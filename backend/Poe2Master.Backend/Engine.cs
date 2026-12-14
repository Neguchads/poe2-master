using System.Diagnostics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using PoeRedux.Models;
using PoeRedux.Patches;
using PoeRedux.Services;

namespace Poe2Master;

public sealed record Request(string Command = "catalog", string IndexPath = "", Selection[]? Patches = null, bool VerifiedOriginals = false);
public sealed record Selection(string Id, JsonObject? Settings = null, Dictionary<string, string>? Icons = null);

/// <summary>One writer and one backup namespace per install. No patch is enabled implicitly.</summary>
public static class Engine
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web) { WriteIndented = true };
    public static string AppRoot
    {
        get
        {
            var configured = Environment.GetEnvironmentVariable("POE2_MASTER_HOME");
            if (!string.IsNullOrWhiteSpace(configured)) return Path.GetFullPath(configured);

            for (var directory = new DirectoryInfo(AppContext.BaseDirectory); directory is not null; directory = directory.Parent)
                if (File.Exists(Path.Combine(directory.FullName, "InGameStateMonitor.ahk"))) return directory.FullName;

            throw new DirectoryNotFoundException("Could not locate the PoE2 Master folder; set POE2_MASTER_HOME.");
        }
    }

    public static string StateRoot => Path.Combine(AppRoot, "state", "installs");

    // A stable installation identity prevents restoring a different copy's originals.
    public static string InstallId(string index) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(Path.GetFullPath(index).ToUpperInvariant())))[..24];

    public static List<IPatch> Catalog() => [.. PatchCatalog.Create(PoeGame.PoE2), new TinySounds("skill-sounds"), new TinySounds("monster-sounds"), new TinySounds("disable-sounds"), new TinyCompact()];

    // Reject unknown IDs and invalid settings before any game/backup file is opened.
    public static List<IPatch> Select(Selection[] selections)
    {
        var catalog = Catalog().ToDictionary(p => p.Id);
        var selected = new List<IPatch>();
        foreach (var selection in selections)
        {
            try
            {
                if (!catalog.Remove(selection.Id, out var patch))
                    throw new InvalidDataException($"Unknown or duplicate patch: {selection.Id}");
                if (selection.Settings is not null)
                {
                    if (patch is not IPatchSettings configurable)
                        throw new InvalidDataException($"Patch has no settings: {selection.Id}");
                    if (patch is Camera && selection.Settings["zoom"] is JsonNode z &&
                        (!z.AsValue().TryGetValue<double>(out var zoom) || !double.IsFinite(zoom) || zoom < Camera.MinZoom || zoom > Camera.MaxZoom))
                        throw new InvalidDataException("Camera zoom must be between 1.2 and 10.");
                    configurable.LoadSettings(selection.Settings);
                }
                if (selection.Icons is not null)
                {
                    if (patch is not MonsterIcons icons) throw new InvalidDataException("Icons belong to monster-icons.");
                    foreach (var (id, icon) in selection.Icons)
                    {
                        if (icons.IconOf(id) is null || string.IsNullOrWhiteSpace(icon) || icon.Length > 100 || icon.Any(c => !char.IsAsciiLetterOrDigit(c) && c != '_'))
                            throw new InvalidDataException($"Invalid icon: {id}");
                        icons.SetIcon(id, icon);
                    }
                }
                selected.Add(patch);
            }
            catch (Exception error)
            {
                if (!error.Data.Contains("moduleId")) error.Data["moduleId"] = selection.Id;
                throw;
            }
        }
        return selected;
    }

    // Only the real PoE2 loose index is supported initially; GGPK can be added with
    // equivalent installation checks rather than accepting arbitrary .bin files.
    public static string ValidateIndex(string path)
    {
        var index = Path.GetFullPath(path);
        if (!File.Exists(index) || !Path.GetFileName(index).Equals("_.index.bin", StringComparison.OrdinalIgnoreCase)
            || !new DirectoryInfo(Path.GetDirectoryName(index)!).Name.Equals("Bundles2", StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Select Path of Exile 2/Bundles2/_.index.bin.");
        var install = Directory.GetParent(Path.GetDirectoryName(index)!)!.FullName;
        if (!Directory.EnumerateFiles(install, "PathOfExile*.exe").Any())
            throw new InvalidDataException("PoE2 executable not found beside Bundles2.");
        return index;
    }

    public static bool GameRunning() => Process.GetProcesses().Any(p =>
    {
        using (p) return p.ProcessName.StartsWith("PathOfExile", StringComparison.OrdinalIgnoreCase);
    });

    // External writers do not share manifests. A conservative migration block is
    // safer than labelling an already-modified file as an original.
    public static string? ExternalBackupConflict()
    {
        var local = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        if (File.Exists(Path.Combine(local, "tiny-poe2smoother", "poe2.bak")))
            return "Restore in tiny-poe2smoother first, then archive its poe2.bak outside that folder. Existing tiny backup prevents a clean migration.";
        if (Directory.Exists(Path.Combine(local, "PoeRedux", "Backups")) && Directory.EnumerateFiles(Path.Combine(local, "PoeRedux", "Backups"), "poe2.*").Any())
            return "Restore the standalone PoeRedux backup before using the unified writer.";
        return null;
    }

    // An unreadable index cannot have started patching. Create the interruption
    // marker only after a successful open/parse, before invoking the writer.
    public static PatchResult WithIndexMarker(string index, string pending, Request request, Func<LibBundle3.Index, PatchResult> action) =>
        GameIndex.Use(index, true, i =>
        {
            File.WriteAllText(pending, JsonSerializer.Serialize(request, Json));
            return action(i);
        });

    // Recovery without a backup cannot restore anything. Require an explicit
    // original-file verification acknowledgement and validate before clearing.
    public static void RecoverInterrupted(string pending, string state, bool verifiedOriginals, bool hasBackup, Action validate)
    {
        if (!File.Exists(pending)) throw new InvalidOperationException("No interrupted operation found.");
        if (hasBackup) throw new InvalidOperationException("A backup exists. Use Restore original instead.");
        if (!verifiedOriginals) throw new InvalidOperationException("Verify the game files in Steam first, then acknowledge verified originals.");
        validate();
        if (File.Exists(state)) File.Move(state, state + ".recovered-" + Guid.NewGuid().ToString("N"));
        File.Delete(pending);
    }

    // Catalog is read-only and independent of a running game. Mutations acquire an
    // OS file lock before opening the backup store or index.
    public static object Execute(Request request) => Execute(request, null);

    public static object Execute(Request request, OperationJournal? journal)
    {
        if (request.Command == "catalog")
            return new { ok = true, patches = Catalog().Select(p => new
            {
                p.Id, p.Name, p.Description,
                colorGroups = (p as ColorMods)?.Groups.Select(g => new { g.Id, color = g.Color.Hex }),
                colorLines = (p as ColorMods)?.Lines.Select(l => new { l.Key, l.Text, l.Category, choice = ((ColorMods)p).DefaultChoice(l.Key) }),
                kept = (p as FolderSweepPatch)?.Kept,
                switches = (p as SwitchPatch)?.Switches.Select(s => new { s.Id, s.Name, enabled = s.OnByDefault, icon = (p as MonsterIcons)?.IconOf(s.Id) }),
                settings = (p as IPatchSettings)?.SaveSettings(),
                experimental = new[] { "environment", "light", "shadow", "post-process", "particles", "effects", "mtx", "black-screen", "camera" }.Contains(p.Id)
            }) };
        if (request.Command is not ("status" or "apply" or "restore" or "recover")) throw new InvalidDataException("Unknown command.");
        var index = ValidateIndex(request.IndexPath);
        var directory = Path.Combine(StateRoot, InstallId(index));
        Directory.CreateDirectory(directory);
        using var installLock = new FileStream(Path.Combine(directory, "writer.lock"), FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None);
        BackupStore.BackupDirectory = Path.Combine(directory, "Backups");
        var state = Path.Combine(directory, "applied.json");
        if (request.Command == "status")
            return new { ok = true, indexPath = index, gameRunning = GameRunning(), backupDirectory = BackupStore.BackupDirectory,
                migrationRequired = ExternalBackupConflict(), interrupted = File.Exists(Path.Combine(directory, "pending.json")),
                backupExists = BackupStore.HasBackup(PoeGame.PoE2), applied = File.Exists(state) ? JsonNode.Parse(File.ReadAllText(state)) : null };
        if (GameRunning()) throw new InvalidOperationException("Close Path of Exile before applying or restoring patches.");
        var pending = Path.Combine(directory, "pending.json");
        if (request.Command == "recover")
        {
            RecoverInterrupted(pending, state, request.VerifiedOriginals, BackupStore.HasBackup(PoeGame.PoE2), () =>
                GameIndex.Use(index, true, i => i.Files.Count > 0 ? true : throw new InvalidDataException("Game index is empty.")));
            return new { ok = true, command = "recover", message = "Interrupted marker cleared after acknowledged Steam verification. No game files were restored or patched by this action." };
        }
        if (request.Command == "apply" && ExternalBackupConflict() is { } conflict) throw new InvalidOperationException(conflict);
        var previous = ReadAppliedSelections(state);
        journal?.IncludePreviouslyApplied(previous);
        var patches = request.Command == "restore" ? [] : Select(request.Patches ?? throw new InvalidDataException("Missing patches."));
        // A pending marker survives crashes: recovery requires restore/Steam verification,
        // and an unverified partial apply is never presented as successful.
        if (File.Exists(pending) && request.Command != "restore")
            throw new InvalidOperationException("An earlier operation was interrupted. Restore first; if restoration fails, verify the game in Steam.");
        if (request.Command == "restore" && !BackupStore.HasBackup(PoeGame.PoE2))
            throw new InvalidOperationException("No unified backup found. Restore with the original tool or verify game files in Steam.");
        var result = WithIndexMarker(index, pending, request, i => request.Command == "restore"
            ? PatchRunner.Restore(i, PoeGame.PoE2, journal?.Progress)
            : PatchRunner.Run(i, patches, PoeGame.PoE2, journal?.Progress, journal is null ? null : journal.ModuleFailed));
        var summary = new { ok = true, command = request.Command, result.FilesChecked, result.FilesWritten, result.FilesRestored,
            result.FilesBackedUp, result.FilesReplacedByGame, notFound = result.PatchesThatFoundNothing.Select(p => p.Id).ToArray(),
            notes = patches.OfType<MonsterIcons>().SelectMany(p => p.Notes).ToArray(), backupDirectory = BackupStore.BackupDirectory };
        var record = new { indexPath = index, completedUtc = DateTime.UtcNow, patches = request.Command == "restore" ? Array.Empty<Selection>() : request.Patches, result = summary };
        File.WriteAllText(state + ".tmp", JsonSerializer.Serialize(record, Json));
        File.Move(state + ".tmp", state, true);
        File.Delete(pending);
        var requested = request.Command == "restore" ? Array.Empty<Selection>() : request.Patches ?? [];
        var notFound = result.PatchesThatFoundNothing.Select(p => p.Id).ToHashSet(StringComparer.Ordinal);
        var modules = requested.Select(p => p.Id).Concat(previous.Select(p => p.Id)).Distinct(StringComparer.Ordinal).Select(id =>
            request.Command == "restore"
                ? new OperationModule(id, "success", "Original restaurado.")
                : !requested.Any(p => p.Id == id)
                    ? new OperationModule(id, "success", "Patch removido; arquivos originais restaurados.")
                    : notFound.Contains(id)
                        ? new OperationModule(id, "warning", "Nenhuma correspondência no jogo; o patch não foi confirmado.")
                        : new OperationModule(id, "success", "Patch aplicado e estado salvo.")).ToArray();
        var outcome = journal?.Complete(modules);
        var response = JsonSerializer.SerializeToNode(summary, Json)!.AsObject();
        response["applied"] = JsonSerializer.SerializeToNode(record, Json);
        response["status"] = outcome?.Status ?? (modules.Any(m => m.Status == "warning") ? "warning" : "success");
        response["modules"] = JsonSerializer.SerializeToNode(modules, Json);
        if (outcome is not null) response["logPath"] = outcome.LogPath;
        return response;
    }

    private static Selection[] ReadAppliedSelections(string state)
    {
        if (!File.Exists(state)) return [];
        try
        {
            var node = JsonNode.Parse(File.ReadAllText(state))?["patches"];
            return node?.Deserialize<Selection[]>(Json) ?? [];
        }
        catch (JsonException) { return []; }
    }
}
