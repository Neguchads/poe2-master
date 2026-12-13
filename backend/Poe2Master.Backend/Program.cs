using System.Text.Json;
using Poe2Master;

// JSON files keep paths/settings out of shell syntax. Always emit a structured result,
// including failure, so the host never confuses process exit with successful patching.
if (args.Length != 2) return 2;
object result;
int exit = 0;
try
{
    var request = JsonSerializer.Deserialize<Request>(File.ReadAllText(args[0]), Engine.Json)
        ?? throw new InvalidDataException("Empty request.");
    result = Engine.Execute(request);
}
catch (Exception e)
{
    exit = 1;
    result = new { ok = false, error = e.Message };
}
var target = Path.GetFullPath(args[1]);
File.WriteAllText(target + ".tmp", JsonSerializer.Serialize(result, Engine.Json));
File.Move(target + ".tmp", target, true);
return exit;
