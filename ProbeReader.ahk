#Requires AutoHotkey v2.0
#Warn All, Off
#Include ahk/PoE2MemoryReader.ahk
#Include ahk/ErrorLogger.ahk
#Include ahk/JsonFull.ahk
#Include ahk/EntityJunkFilter.ahk

; Read-only compatibility probe. No overlays, timers, hotkeys or input injection.
; Prints a bounded JSON snapshot to stdout and exits nonzero when attachment fails.
global g_errorLogPath := A_ScriptDir "\logs\reader-probe.log"
global g_errorLogMaxBytes := 524288
reader := PoE2GameStateReader()
LoadEntityJunkFilter()
try
{
    rejectedReader := RejectedCandidateProbe()
    if rejectedReader.ResolveGameStatesAddressFallback() != 0
        throw Error("Unvalidated heuristic candidate was accepted")
    if !reader.Connect(true)
        throw Error("Critical pattern validation failed")
    snapshot := reader.ReadSnapshot()
    if !(snapshot is Map && snapshot.Has("inGameState") && snapshot["inGameState"] is Map)
        throw Error("No in-game snapshot")
    game := snapshot["inGameState"]
    area := game["areaInstance"]
    result := Map("state", snapshot["currentStateName"], "patterns", reader.PatternScanReport,
        "level", area["currentAreaLevel"], "vitals", area["playerVitals"],
        "ui", game["importantUiElements"], "controller", game["isControllerMode"])
    if area.Has("playerSkills")
        result["skills"] := area["playerSkills"]
    if area.Has("serverData") && area["serverData"] is Map
        result["inventories"] := area["serverData"]
    FileAppend(JsonFull_Stringify(result), "*")
    ExitApp(0)
}

catch as err
{
    FileAppend(JsonFull_Stringify(Map("error", err.Message, "line", err.Line)), "*")
    ExitApp(1)
}

; Supplies a rejected candidate to exercise fallback rejection without touching game memory.
; The old implementation returned this raw address even after validation failed.
class RejectedCandidateProbe extends PoE2GameStateReader
{
    ScanForGameStatesCandidates() => [Map("calculated", 0x12345000)]
    ValidateGameStatesAddress(address) => false
}
