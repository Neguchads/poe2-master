using System.Buffers.Binary;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using Poe2Master;
using PoeRedux.Models;
using PoeRedux.Patches;
using PoeRedux.Services;
using PoeRedux.Tests;
using Xunit;

public class EngineTests
{
    [Fact]
    public void PatchStateLivesBesideThePortableApp()
    {
        Assert.Equal(Path.GetFullPath(Path.Combine(Engine.AppRoot, "state", "installs")), Engine.StateRoot);
        Assert.DoesNotContain("AppData", Engine.StateRoot, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public void TinyMigratedRulesExistAndRetainExplicitColorChoices()
    {
        var rules = new[] {"monster_life_+%_final_from_map", "map_players_cannot_gain_flask_charges", "map_heist_monster_life_+%_final_from_sextant"};
        var lines = new JsonObject();
        foreach(var id in rules)lines[id]=new JsonObject{["on"]=true,["group"]="Dangerous"};
        var patch=Assert.IsType<ColorMods>(Assert.Single(Engine.Select([new("color-mods",new JsonObject{["lines"]=lines})])));
        foreach(var id in rules){Assert.Contains(patch.Lines,l=>l.Key==id);Assert.True(patch.Choices[id].Enabled);Assert.Equal("Dangerous",patch.Choices[id].Group);}
    }

    [Fact]
    public void IndexOpenFailureDoesNotStrandPendingMarker()
    {
        var root = Path.Combine(Path.GetTempPath(), "poe2-marker-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        var index = Path.Combine(root, "_.index.bin");
        var pending = Path.Combine(root, "pending.json");
        File.WriteAllBytes(index, new byte[16]);
        bool writerEntered = false;
        Assert.ThrowsAny<Exception>(() => Engine.WithIndexMarker(index, pending, new Request("apply", index, []), _ =>
        {
            writerEntered = true;
            throw new InvalidOperationException("Writer must not run on unreadable index.");
        }));
        Assert.False(writerEntered);
        Assert.False(File.Exists(pending));
    }

    [Fact]
    public void RecoveryKeepsMarkerWithoutAcknowledgementOrOnValidationFailure()
    {
        var root = Path.Combine(Path.GetTempPath(), "poe2-recovery-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        var pending = Path.Combine(root, "pending.json"); var state = Path.Combine(root, "applied.json");
        File.WriteAllText(pending, "{}");
        bool validated = false;
        Assert.Throws<InvalidOperationException>(() => Engine.RecoverInterrupted(pending,state,false,false,()=>validated=true));
        Assert.Throws<InvalidOperationException>(() => Engine.RecoverInterrupted(pending,state,true,true,()=>validated=true));
        Assert.False(validated); Assert.True(File.Exists(pending));
        Assert.Throws<InvalidDataException>(() => Engine.RecoverInterrupted(pending,state,true,false,()=>throw new InvalidDataException("unreadable")));
        Assert.True(File.Exists(pending));
    }

    [Fact]
    public void RecoveryAfterVerifiedOriginalsClearsMarkerAndArchivesStaleState()
    {
        var root = Path.Combine(Path.GetTempPath(), "poe2-recovery-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        var pending = Path.Combine(root, "pending.json"); var state = Path.Combine(root, "applied.json");
        File.WriteAllText(pending, "{}"); File.WriteAllText(state, "old-state");
        bool validated = false;
        Engine.RecoverInterrupted(pending,state,true,false,()=>{Assert.True(File.Exists(pending));validated=true;});
        Assert.True(validated); Assert.False(File.Exists(pending)); Assert.False(File.Exists(state));
        Assert.Equal("old-state", File.ReadAllText(Assert.Single(Directory.GetFiles(root, "applied.json.recovered-*"))));
    }

    [Fact]
    public void CatalogRoundTripsAcrossJsonContract()
    {
        var response = JsonSerializer.SerializeToNode(Engine.Execute(new Request()), Engine.Json)!;
        Assert.True(response["ok"]!.GetValue<bool>());
        var ids = response["patches"]!.AsArray().Select(p => p!["id"]!.GetValue<string>()).ToArray();
        Assert.Equal(ids.Length, ids.Distinct().Count());
        foreach (var id in new[] { "camera", "corpse", "loading-screen", "monster-icons", "skill-sounds", "compact-mod-lines" }) Assert.Contains(id, ids);
        var selections = JsonSerializer.Deserialize<Selection[]>("[{\"id\":\"camera\",\"settings\":{\"zoom\":10}}]", Engine.Json)!;
        Assert.Equal(10, Assert.IsType<Camera>(Assert.Single(Engine.Select(selections))).ZoomLevel);
    }

    [Fact]
    public void InvalidSelectionFailsBeforeWrites()
    {
        Assert.Throws<InvalidDataException>(() => Engine.Select([new("does-not-exist")]));
        Assert.Throws<InvalidDataException>(() => Engine.Select([new("camera"), new("camera")]));
        Assert.Throws<InvalidDataException>(() => Engine.Select([new("camera", new JsonObject { ["zoom"] = 100 })]));
        Assert.Throws<InvalidDataException>(() => Engine.Select([new("monster-icons", Icons: new() { ["bosses"] = "bad{}icon" })]));
        Assert.Throws<InvalidDataException>(() => Engine.Select([new("corpse", new JsonObject())]));
    }

    [Fact]
    public void CameraIconsAndSwitchesSurviveSettingsRoundTrip()
    {
        var selected = Engine.Select([new("camera", new JsonObject { ["zoom"] = 8.5 }),
            new("monster-icons", new JsonObject { ["off"] = new JsonArray("normal") }, new() { ["bosses"] = "BlightBoss" })]);
        Assert.Equal(8.5, ((Camera)selected[0]).ZoomLevel);
        var icons = Assert.IsType<MonsterIcons>(selected[1]);
        var copy = new MonsterIcons(PoeGame.PoE2); copy.LoadSettings(icons.SaveSettings() ?? new());
        Assert.Contains("normal", copy.Off); Assert.Equal("BlightBoss", copy.IconOf("bosses"));
    }

    [Fact]
    public void InstallIdentityIsStableAndSeparated()
    {
        var first = Path.Combine(Path.GetTempPath(), "one", "Bundles2", "_.index.bin");
        Assert.Equal(Engine.InstallId(first), Engine.InstallId(first.ToLowerInvariant()));
        Assert.NotEqual(Engine.InstallId(first), Engine.InstallId(Path.Combine(Path.GetTempPath(), "two", "Bundles2", "_.index.bin")));
        Assert.Throws<InvalidDataException>(() => Engine.ValidateIndex(Path.Combine(Path.GetTempPath(), "arbitrary.bin")));
    }

    [Fact]
    public void TinySoundAdapterPreservesRenderAndProtectedAssets()
    {
        var original = SyntheticGame.Utf16("SoundEvents\r\n{\r\n nested { x = \"}\" }\r\n}\r\nRender\r\n{ visible = true }\r\nSoundParams\r\n{ volume = 1 }\r\n");
        var text = SyntheticGame.Text(TinySounds.Edit(original)!);
        Assert.DoesNotContain("nested", text); Assert.DoesNotContain("volume", text);
        Assert.Contains("Render\r\n{ visible = true }", text);
        Assert.False(TinySounds.Targets("metadata/characters/char_selection/a.ao", "disable-sounds"));
        Assert.False(TinySounds.Targets("metadata/effects/spells/monsters_effects/league_blight/rewardsystem/a.ao", "disable-sounds"));
        Assert.False(TinySounds.Targets("metadata/effects/spells/a.pet", "skill-sounds"));
        Assert.True(TinySounds.Targets("metadata/effects/spells/a.ao", "skill-sounds"));
        Assert.Null(TinySounds.Edit([0,1,2]));
    }

    [Fact]
    public void CompactAdapterAppendsStringsAndKeepsSharedHeap()
    {
        using var stream = new MemoryStream();
        using var writer = new BinaryWriter(stream, Encoding.Unicode, true);
        var key = Encoding.Unicode.GetBytes("ModDescriptionLinePrefix\0\0");
        var current = Encoding.Unicode.GetBytes("Prefix Modifier \"{0}\"\0\0");
        writer.Write(1u); writer.Write(8ul); writer.Write((ulong)(8 + key.Length)); writer.Write(0u);
        writer.Write(Enumerable.Repeat((byte)187, 8).ToArray()); writer.Write(key); writer.Write(current);
        var bytes = stream.ToArray(); var edited = TinyCompact.Edit(bytes)!;
        Assert.True(edited.Length > bytes.Length);
        Assert.True(bytes.AsSpan(24).SequenceEqual(edited.AsSpan(24, bytes.Length - 24)));
        var pointer = BinaryPrimitives.ReadUInt64LittleEndian(edited.AsSpan(12,8));
        Assert.Contains("P \"{0}\"", Encoding.Unicode.GetString(edited, 24 + (int)pointer, edited.Length - 24 - (int)pointer));
        Assert.Equal(edited, TinyCompact.Edit(edited));
        Assert.Null(TinyCompact.Edit([1,2,3]));
    }

    [Fact]
    public void MixedTinyAndReduxApplyRestoreReturnsOriginalBytes()
    {
        var files = new Dictionary<string,byte[]> {
            ["metadata/effects/spells/example.ao"] = SyntheticGame.Utf16("SoundEvents\r\n{\r\n sound = yes\r\n}\r\nRender {}"),
            ["metadata/monsters/monster.ot"] = SyntheticGame.Utf16("Life {}\r\nActor\r\n{\r\n\tx = 1\r\n}\r\n"),
            ["data/untouched.txt"] = Encoding.ASCII.GetBytes("untouched")
        };
        using var game = new SyntheticGame(files);
        var result = game.Use(i => PatchRunner.Run(i, Engine.Select([new("skill-sounds"),new("corpse")]), PoeGame.PoE2));
        Assert.Equal(2, result.FilesWritten);
        Assert.Contains("DisableRendering", SyntheticGame.Text(game.ReadAll()["metadata/monsters/monster.ot"]));
        game.Use(i => PatchRunner.Restore(i,PoeGame.PoE2));
        Assert.Equal(files, game.ReadAll());
        Assert.True(BackupStore.HasBackup(PoeGame.PoE2));
        Assert.NotEmpty(BackupStore.GetArchives(PoeGame.PoE2));
    }

    [Fact]
    public void InterruptedRestoreKeepsBackupHashesForAnotherRestoreAttempt()
    {
        const string path = "metadata/effects/spells/example.ao";
        var original = Encoding.UTF8.GetBytes("original bytes");
        var patched = Encoding.UTF8.GetBytes("patched bytes");
        var directory = Path.Combine(Path.GetTempPath(), "poe2-backup-retry-tests", Guid.NewGuid().ToString("N"));
        var previous = BackupStore.BackupDirectory;
        try
        {
            BackupStore.BackupDirectory = directory;
            var store = BackupStore.Open(PoeGame.PoE2);
            using (var session = store.BeginSession())
            {
                session.Add(path, original);
                Assert.True(session.Commit());
                store.AddArchive(session.ArchivePath);
            }
            store.RecordWrite(path, new BackupEntry { Archive = Path.GetFileName(store.Archives[0]), Original = BackupStore.Hash(original) }, BackupStore.Hash(patched));
            store.Save();
            store.CloseArchives();

            // Persist a restore hash before the bundle/index save, as PatchRunner does.
            var pending = BackupStore.Open(PoeGame.PoE2);
            pending.RecordRestorePending(path, BackupStore.Hash(original));
            pending.Save();
            pending.CloseArchives();

            var retry = BackupStore.Open(PoeGame.PoE2);
            var entry = Assert.IsType<BackupEntry>(retry.Find(path));
            Assert.True(entry.Wrote(BackupStore.Hash(original)));
            Assert.True(entry.Wrote(BackupStore.Hash(patched)));
            Assert.Equal(original, retry.ReadOriginal(path));
            retry.CloseArchives();
        }
        finally
        {
            BackupStore.BackupDirectory = previous;
            if (Directory.Exists(directory)) Directory.Delete(directory, true);
        }
    }

    [Fact]
    public void PatchTransformFailureIdentifiesTheModule()
    {
        using var game = new SyntheticGame(new Dictionary<string, byte[]> { ["test-target.txt"] = [1, 2, 3] });
        var failedModule = "";
        var error = Assert.Throws<InvalidDataException>(() => game.Use(index => PatchRunner.Run(index,
            [new ThrowingPatch()], PoeGame.PoE2, patchFailed: (id, _) => failedModule = id)));
        Assert.Equal("test-failure", failedModule);
        Assert.Equal("test-failure", error.Data["moduleId"]);
        Assert.Equal("transform exploded", error.Message);
    }

    [Fact]
    public void OperationJournalReportsModuleStatesWithoutLoggingSettingsOrInstallPath()
    {
        var directory = Path.Combine(Path.GetTempPath(), "poe2-journal-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        const string privatePath = "C:\\Users\\Example\\PoE2\\Bundles2\\_.index.bin";
        var journal = new OperationJournal(directory);
        journal.Start(new Request("apply", privatePath, [new("camera", new JsonObject { ["zoom"] = 9.5 })]));
        journal.Progress.Report(new(PatchStage.Patching, 1, 2, "camera"));
        var outcome = journal.Complete([new("camera", "success", "Patch aplicado e estado salvo.")]);

        Assert.Equal("success", outcome.Status);
        Assert.Equal("success", Assert.Single(outcome.Modules).Status);
        Assert.True(File.Exists(Path.Combine(directory, "progress.json")));
        var progress = JsonNode.Parse(File.ReadAllText(Path.Combine(directory, "progress.json")))!;
        Assert.Equal("success", progress["status"]!.GetValue<string>());
        var log = File.ReadAllText(outcome.LogPath);
        Assert.Contains("camera", log);
        Assert.DoesNotContain(privatePath, log);
        Assert.DoesNotContain("9.5", log);
    }

    [Fact]
    public async Task OperationJournalRetriesProgressReplacementWhilePollerReadsTheFile()
    {
        var directory = Path.Combine(Path.GetTempPath(), "poe2-journal-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        var journal = new OperationJournal(directory);
        journal.Start(new Request("apply", "index", [new("camera")]));

        var reader = File.Open(Path.Combine(directory, "progress.json"), FileMode.Open, FileAccess.Read, FileShare.Read);
        var releaseReader = Task.Run(async () =>
        {
            await Task.Delay(100);
            reader.Dispose();
        });

        journal.Progress.Report(new(PatchStage.Patching, 1, 2, "camera"));
        await releaseReader;

        var progress = JsonNode.Parse(File.ReadAllText(Path.Combine(directory, "progress.json")))!;
        Assert.Equal("running", progress["status"]!.GetValue<string>());
        Assert.Equal("camera", progress["currentModuleId"]!.GetValue<string>());
    }

    [Fact]
    public void OperationJournalMarksTheFailedModuleAndAbortsUnconfirmedModules()
    {
        var directory = Path.Combine(Path.GetTempPath(), "poe2-journal-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        var journal = new OperationJournal(directory);
        var requested = new[] { new Selection("camera"), new Selection("minimap") };
        const string privatePath = "C:\\Users\\Example\\PoE2\\Bundles2\\_.index.bin";
        journal.Start(new Request("apply", privatePath, requested));
        var error = new InvalidDataException(privatePath + " was unreadable") { Data = { ["moduleId"] = "camera" } };
        var outcome = journal.Fail(error);

        Assert.Equal("camera", outcome.FailedModule);
        Assert.Equal("error", outcome.Modules.Single(m => m.Id == "camera").Status);
        Assert.Equal("aborted", outcome.Modules.Single(m => m.Id == "minimap").Status);
        var progress = JsonNode.Parse(File.ReadAllText(Path.Combine(directory, "progress.json")))!;
        Assert.Equal("error", progress["status"]!.GetValue<string>());
        var events = File.ReadLines(outcome.LogPath).Select(line => JsonNode.Parse(line)!["message"]!.GetValue<string>()).ToArray();
        Assert.Contains(events, message => message.Contains("[instalação do jogo]", StringComparison.Ordinal));
        Assert.DoesNotContain(events, message => message.Contains(privatePath, StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void RestoreFailureUsesPreviouslyAppliedModulesNotCurrentFormSelection()
    {
        var directory = Path.Combine(Path.GetTempPath(), "poe2-journal-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        var journal = new OperationJournal(directory);
        const string privatePath = "C:\\Users\\Example\\PoE2\\Bundles2\\_.index.bin";
        journal.Start(new Request("restore", privatePath, [new("minimap")]));
        journal.IncludePreviouslyApplied([new("camera")]);
        var outcome = journal.Fail(new InvalidOperationException("game is running"));

        Assert.Equal("operation", outcome.FailedModule);
        Assert.Equal("aborted", Assert.Single(outcome.Modules, module => module.Id == "camera").Status);
        Assert.DoesNotContain(outcome.Modules, module => module.Id == "minimap");
    }

    [Fact]
    public void RestoreJournalListsPreviouslyAppliedModulesInsteadOfCurrentSelection()
    {
        var directory = Path.Combine(Path.GetTempPath(), "poe2-journal-tests", Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        var journal = new OperationJournal(directory);
        journal.Start(new Request("restore", "index", [new("camera")]));
        journal.IncludePreviouslyApplied([new("minimap")]);
        var outcome = journal.Complete([new("minimap", "success", "Original restaurado.")]);
        Assert.Equal("success", outcome.Status);
        Assert.Equal("minimap", Assert.Single(outcome.Modules).Id);
    }

    private sealed class ThrowingPatch : IPatch
    {
        public string Id => "test-failure";
        public string Name => "Test failure";
        public string Description => "Throws in a file transform.";
        public void Collect(LibBundle3.Nodes.DirectoryNode root, PatchPlan plan) =>
            plan.Add(root.Children.OfType<LibBundle3.Nodes.FileNode>().Single(), _ => throw new InvalidDataException("transform exploded"));
    }
}
