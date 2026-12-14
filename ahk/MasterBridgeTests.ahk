#Requires AutoHotkey v2.0
#Warn All, Off
#Include MasterLauncher.ahk
#Include JsonFull.ahk

; Exercises the real asynchronous AHK -> backend file/process bridge with a
; read-only catalog request. No game files or process memory are touched.
MasterInit()
g_masterBackendExe := A_ScriptDir "\..\backend\publish\Poe2Master.Backend.exe"
g_bridgeResult := ""
payload := '{"command":"catalog","patches":[{"id":"color-mods","settings":{"lines":{"test":{"on":false,"group":"good"}}},"icons":null}]}'
try
{
    cold := MasterStartupMode(["--launcher-only"])
    migrated := MasterStartupMode(["--migrated-profile"])
    ordinary := MasterStartupMode([])
    if (!cold["launcherOnly"] || cold["resumePreferences"] || !migrated["launcherOnly"] || !migrated["resumePreferences"] || ordinary["launcherOnly"])
        throw Error("Startup mode must preserve explicit migration without auto-connecting")
    MasterCommand(payload)
    if !IsObject(g_masterJob)
        throw Error("Backend job did not start: " g_bridgeResult)
    actualJobDirectory := g_masterJob["directory"]
    if (SubStr(StrLower(actualJobDirectory), 1, StrLen(StrLower(MasterJobsPath()))) != StrLower(MasterJobsPath()))
        throw Error("Persistent operation files must stay beside the portable launcher")
    actual := FileRead(g_masterJob["directory"] "\request.json", "UTF-8")
    if (actual != payload)
        throw Error("JSON types changed in AHK bridge")
    deadline := A_TickCount + 15000
    while (IsObject(g_masterJob) && A_TickCount < deadline)
        Sleep(50)
    if IsObject(g_masterJob)
        throw Error("Backend catalog timed out")
    if !InStr(g_bridgeResult, '"ok": true') || !InStr(g_bridgeResult, '"camera"')
        throw Error("Backend catalog result was not returned: " g_bridgeResult)
    DirDelete(actualJobDirectory, 1)
    logDiscoveryRoot := A_Temp "\poe2-master-log-discovery-" A_TickCount
    oldJob := logDiscoveryRoot "\older-job", newJob := logDiscoveryRoot "\newer-job"
    DirCreate(oldJob), DirCreate(newJob)
    oldLog := oldJob "\operation.jsonl", newLog := newJob "\operation.jsonl"
    FileAppend("old`n", oldLog, "UTF-8-RAW"), FileAppend("new`n", newLog, "UTF-8-RAW")
    FileSetTime("20260101000000", oldLog, "M"), FileSetTime("20260201000000", newLog, "M")
    if (MasterFindLastLog(logDiscoveryRoot) != newLog)
        throw Error("Restart log discovery must enumerate job folders and choose the newest journal")
    DirDelete(logDiscoveryRoot, 1)
    testLogDir := MasterJobsPath() "bridge-test-" A_TickCount
    DirCreate(testLogDir)
    g_masterLastLog := testLogDir "\operation.jsonl"
    FileAppend('{"level":"error","moduleId":"camera","message":"transform failed"}`n', g_masterLastLog, "UTF-8-RAW")
    MasterReadLogs()
    if !InStr(g_bridgeResult, "masterLogsReceive") || !InStr(g_bridgeResult, "moduleId")
        throw Error("Logs viewer did not read the internally selected operation journal: " g_bridgeResult)
    DirDelete(testLogDir, 1)
    progressPath := A_Temp "\poe2-master-progress-" A_TickCount ".json"
    FileAppend('{"status":"running","message":"module progress"}', progressPath, "UTF-8-RAW")
    g_masterJob := Map("pid", DllCall("GetCurrentProcessId"), "progress", progressPath, "lastProgress", "", "output", "", "directory", A_Temp)
    MasterPoll()
    if !InStr(g_bridgeResult, "masterProgress(JSON.parse(") || !InStr(g_bridgeResult, "module progress")
        throw Error("Live JSON progress was not delivered safely: " g_bridgeResult)
    g_masterJob := 0
    FileDelete(progressPath)
    g_launcherOnly := true
    g_updatesPaused := true
    g_autoPilotEnabled := true
    g_autoFlaskEnabled := true
    g_hotkeyGroups := [Map("enabled", 1)]
    g_hkEvalInterval := 120
    MasterEnableMonitor()
    if (g_launcherOnly || g_updatesPaused || g_autoPilotEnabled || g_autoFlaskEnabled || g_hotkeyGroups[1]["enabled"])
        throw Error("Monitor activation must not enable input automation")
    FileAppend("PASS: startup modes, monitor input guards and async JSON bridge`n", "*")
    ExitApp(0)
}
catch as e
{
    FileAppend("FAIL: " e.Message "`n", "**")
    ExitApp(1)
}

; Captures the WebView delivery for this headless bridge test.
WebViewExec(script)
{
    global g_bridgeResult
    g_bridgeResult := script
}

; Test-only configuration fallback; catalog never needs a game path.
_ConfigPath() => A_Temp "\poe2-master-no-config.ini"

; Emits bridge exceptions into the test stderr stream.
LogError(label, error)
{
    FileAppend(label ": " error.Message "`n", "**")
}

; Monitor collaborators are inert in this test: no game attachment, timers with
; input side effects or WebView are created. The real transition above is tested.
HotkeysRegisterAll() => 0
RegisterCombatHotkey() => 0
RegisterW2STuneHotkeys() => 0
HotkeysEvaluateTick() => 0
UpdateRadarFast() => 0
ReadAndShow() => 0
EnsureConnected() => 0
