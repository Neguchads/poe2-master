#Requires AutoHotkey v2.0
#Warn All, Off
#Include MasterLauncher.ahk
#Include JsonFull.ahk

; Exercises the real asynchronous AHK -> backend file/process bridge with a
; read-only catalog request. No game files or process memory are touched.
MasterInit()
g_masterStateRoot := A_Temp "\poe2-master-bridge-state-" A_TickCount
EnvSet("POE2_MASTER_HOME", A_ScriptDir "\..")
g_masterBackendExe := A_ScriptDir "\..\backend\publish\Poe2Master.Backend.exe"
g_bridgeResult := ""
g_webViewReady := true ; normal bridge-flow test starts after the page is ready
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
    actual := FileRead(g_masterJob["directory"] "\request.json", "UTF-8")
    if (actual != payload)
        throw Error("JSON types changed in AHK bridge")
    deadline := A_TickCount + 15000
    while (IsObject(g_masterJob) && A_TickCount < deadline)
    {
        MasterPoll()
        Sleep(50)
    }
    if IsObject(g_masterJob)
        throw Error("Backend catalog timed out")
    if !InStr(g_bridgeResult, "window.masterReceive(") || !InStr(g_bridgeResult, "color-mods")
        throw Error("Backend catalog result was not dispatched to the asynchronous WebView")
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
    if !InStr(g_bridgeResult, "window.masterLogsReceive(JSON.parse(") || !InStr(g_bridgeResult, "moduleId")
        throw Error("Logs viewer did not dispatch the internally selected operation journal")
    DirDelete(testLogDir, 1)
    DirDelete(MasterStateRoot(), 1)
    progressPath := A_Temp "\poe2-master-progress-" A_TickCount ".json"
    FileAppend('{"status":"running","message":"module progress"}', progressPath, "UTF-8-RAW")
    g_masterJob := Map("pid", DllCall("GetCurrentProcessId"), "progress", progressPath, "lastProgress", "", "output", "", "directory", A_Temp)
    MasterPoll()
    if !InStr(g_bridgeResult, "window.masterProgress(JSON.parse(") || !InStr(g_bridgeResult, "module progress")
        throw Error("Live JSON progress was not dispatched safely")
    g_masterJob := 0
    FileDelete(progressPath)
    readyResultPath := A_Temp "\poe2-master-ready-result-" A_TickCount ".json"
    FileAppend('{"ok":true,"patches":[]}', readyResultPath, "UTF-8-RAW")
    g_bridgeResult := ""
    g_masterJob := Map("pid", DllCall("GetCurrentProcessId"), "progress", readyResultPath "-progress.json",
        "lastProgress", "", "output", readyResultPath, "directory", A_Temp, "command", "catalog")
    g_webViewReady := false
    MasterPoll()
    if !IsObject(g_masterJob)
        throw Error("A ready result must be retained until WebView navigation completes")
    MasterPageReady()
    deadline := A_TickCount + 1000
    while (IsObject(g_masterJob) && A_TickCount < deadline)
        Sleep(10)
    if IsObject(g_masterJob) || !InStr(g_bridgeResult, "window.masterReceive(JSON.parse(") || !InStr(g_bridgeResult, "patches")
        throw Error("A completed result must be dispatched after WebView readiness, even while its PID is active")
    FileDelete(readyResultPath)
    ; PageReady must not replace a running job's repeating timer with a single
    ; early poll; simulate a result that arrives after the first 200ms tick.
    delayedResultPath := A_Temp "\poe2-master-delayed-result-" A_TickCount ".json"
    g_masterJob := Map("pid", DllCall("GetCurrentProcessId"), "progress", delayedResultPath "-progress.json",
        "lastProgress", "", "output", delayedResultPath, "directory", A_Temp, "command", "catalog")
    g_webViewReady := false
    SetTimer(MasterPoll, 200)
    MasterPageReady()
    Sleep(350)
    FileAppend('{"ok":true,"patches":[{"id":"delayed"}]}', delayedResultPath, "UTF-8-RAW")
    deadline := A_TickCount + 1500
    while (IsObject(g_masterJob) && A_TickCount < deadline)
        Sleep(25)
    if IsObject(g_masterJob)
        throw Error("PageReady stopped the repeating timer before a delayed backend result arrived")
    if !InStr(g_bridgeResult, "window.masterReceive(") || !InStr(g_bridgeResult, "delayed")
        throw Error("A delayed backend result must be dispatched after PageReady")
    FileDelete(delayedResultPath)
    g_launcherOnly := true
    g_updatesPaused := true
    g_autoPilotEnabled := true
    g_autoFlaskEnabled := true
    g_hotkeyGroups := [Map("enabled", 1)]
    g_hkEvalInterval := 120
    MasterEnableMonitor()
    if (g_launcherOnly || g_updatesPaused || g_autoPilotEnabled || g_autoFlaskEnabled || g_hotkeyGroups[1]["enabled"])
        throw Error("Monitor activation must not enable input automation")
    FileAppend("PASS: startup modes, monitor input guards and asynchronous WebView message bridge`n", "*")
    ExitApp(0)
}
catch as e
{
    FileAppend("FAIL: " e.Message " @ " e.File ":" e.Line " " e.What "`n", "**")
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
