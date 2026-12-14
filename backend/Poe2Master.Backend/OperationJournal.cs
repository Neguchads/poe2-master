using System.Text.Json;
using PoeRedux.Services;

namespace Poe2Master;

public sealed record OperationModule(string Id, string Status, string Message);
public sealed record OperationOutcome(string Status, IReadOnlyList<OperationModule> Modules, string? FailedModule, string LogPath);
public sealed record OperationProgress(string Status, string Command, string Message, string? CurrentModuleId,
    int Completed, int Total, IReadOnlyList<OperationModule> Modules, DateTime UpdatedUtc);
public sealed record OperationEvent(DateTime AtUtc, string Level, string? ModuleId, string Message);

/// <summary>Safe, per-job progress and diagnostic journal. It records module IDs and stage messages, never request settings.</summary>
public sealed class OperationJournal
{
    private static readonly JsonSerializerOptions LogJson = new(JsonSerializerDefaults.Web);
    private readonly object _gate = new();
    private readonly string _directory;
    private readonly Dictionary<string, OperationModule> _modules = new(StringComparer.Ordinal);
    private readonly HashSet<string> _announced = new(StringComparer.Ordinal);
    private string _command = "apply";
    private string _message = "Preparando operação…";
    private string? _currentModule;
    private int _completed;
    private int _total;
    private string? _gamePath;

    public OperationJournal(string directory)
    {
        _directory = Path.GetFullPath(directory);
        Directory.CreateDirectory(_directory);
    }

    public string LogPath => Path.Combine(_directory, "operation.jsonl");
    public IProgress<PatchProgress> Progress => new InlineProgress<PatchProgress>(Report);

    public void Start(Request request)
    {
        lock (_gate)
        {
            _command = request.Command;
            _gamePath = string.IsNullOrWhiteSpace(request.IndexPath) ? null : Path.GetFullPath(request.IndexPath);
            foreach (var patch in request.Command == "restore" ? Array.Empty<Selection>() : request.Patches ?? [])
                _modules.TryAdd(patch.Id, new(patch.Id, "pending", "Aguardando execução."));
            Append("info", null, request.Command == "restore" ? "Restauração iniciada." : "Aplicação iniciada.");
            WriteProgress("running");
        }
    }

    public void IncludePreviouslyApplied(IEnumerable<Selection> selections)
    {
        lock (_gate)
            foreach (var patch in selections)
                _modules.TryAdd(patch.Id, new(patch.Id, "pending", "Aguardando restauração do original."));
    }

    private void Report(PatchProgress value)
    {
        lock (_gate)
        {
            _message = value.Stage switch
            {
                PatchStage.Preparing => "Preparando módulos e verificando arquivos…",
                PatchStage.Patching => "Analisando os arquivos do jogo…",
                PatchStage.Writing => "Gravando alterações com backup…",
                PatchStage.Saving => "Salvando o índice e o backup…",
                _ => "Executando operação…"
            };
            _completed = value.Done;
            _total = value.Total;
            if (value.ModuleId is { } id)
            {
                _currentModule = id;
                if (!_modules.ContainsKey(id)) _modules[id] = new(id, "pending", "Aguardando execução.");
                _modules[id] = _modules[id] with { Status = "running", Message = _message };
                if (_announced.Add(id)) Append("info", id, _message);
            }
            else if ((value.Stage is PatchStage.Writing or PatchStage.Saving) && _currentModule is { } active)
            {
                _modules[active] = _modules[active] with { Status = "running", Message = _message };
            }
            WriteProgress("running");
        }
    }

    public void ModuleFailed(string id, Exception error)
    {
        lock (_gate)
        {
            _modules[id] = new(id, "error", SafeMessage(error.Message));
            _currentModule = id;
            Append("error", id, SafeMessage(error.Message));
            WriteProgress("running");
        }
    }

    public OperationOutcome Complete(IEnumerable<OperationModule> modules)
    {
        lock (_gate)
        {
            foreach (var module in modules)
            {
                _modules[module.Id] = module;
                Append(module.Status == "warning" ? "warning" : "info", module.Id, module.Message);
            }
            var status = _modules.Values.Any(m => m.Status == "warning") ? "warning" : "success";
            _message = status == "success" ? "Operação concluída e estado salvo." : "Operação concluída com módulos sem correspondência.";
            Append(status == "success" ? "success" : "warning", null, _message);
            WriteProgress(status);
            return new(status, _modules.Values.ToArray(), null, LogPath);
        }
    }

    public OperationOutcome Fail(Exception error)
    {
        lock (_gate)
        {
            var failed = error.Data["moduleId"] as string;
            if (!string.IsNullOrWhiteSpace(failed))
            {
                _modules[failed] = new(failed, "error", SafeMessage(error.Message));
                _currentModule = failed;
            }
            else
            {
                _modules["operation"] = new("operation", "error", SafeMessage(error.Message));
                failed = "operation";
            }
            foreach (var id in _modules.Keys.ToArray())
                if (_modules[id].Status is "pending" or "running")
                    _modules[id] = _modules[id] with { Status = "aborted", Message = "Não confirmado; operação interrompida." };
            _message = "Falha na operação. Confira o módulo indicado e consulte os logs.";
            foreach (var module in _modules.Values)
                Append(module.Status == "error" ? "error" : "warning", module.Id, module.Message);
            Append("error", failed, SafeMessage(error.Message));
            var diagnostic = error.ToString();
            if (error.Data["bundlePath"] is string bundlePath)
                diagnostic += Environment.NewLine + "Bundle: " + bundlePath;
            if (error.Data["gameFile"] is string gameFile)
                diagnostic += Environment.NewLine + "Game file: " + gameFile;
            Append("diagnostic", failed, SafeMessage(diagnostic));
            WriteProgress("error");
            return new("error", _modules.Values.ToArray(), failed, LogPath);
        }
    }

    private string SafeMessage(string message)
    {
        if (_gamePath is not { Length: > 0 } path) return message;
        var gameDirectory = Path.GetDirectoryName(path);
        return string.IsNullOrEmpty(gameDirectory)
            ? message
            : message.Replace(gameDirectory, "[instalação do jogo]", StringComparison.OrdinalIgnoreCase);
    }

    private void Append(string level, string? moduleId, string message)
    {
        var json = JsonSerializer.Serialize(new OperationEvent(DateTime.UtcNow, level, moduleId, message), LogJson);
        File.AppendAllText(LogPath, json + Environment.NewLine);
    }

    private void WriteProgress(string status)
    {
        var snapshot = new OperationProgress(status, _command, _message, _currentModule, _completed, _total,
            _modules.Values.ToArray(), DateTime.UtcNow);
        var target = Path.Combine(_directory, "progress.json");
        var temp = target + ".tmp";
        File.WriteAllText(temp, JsonSerializer.Serialize(snapshot, Engine.Json));
        // The AHK poller may briefly hold progress.json open while reading it. Windows
        // denies replacement without FILE_SHARE_DELETE; retry until that read finishes.
        for (var attempt = 0; ; attempt++)
        {
            try
            {
                File.Move(temp, target, true);
                return;
            }
            catch (IOException) when (File.Exists(target) && attempt < 50) { Thread.Sleep(20); }
            catch (UnauthorizedAccessException) when (File.Exists(target) && attempt < 50) { Thread.Sleep(20); }
        }
    }

    private sealed class InlineProgress<T>(Action<T> report) : IProgress<T>
    {
        public void Report(T value) => report(value);
    }
}
