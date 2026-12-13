; Unified patch host. Jobs run out of process so scanning bundles never blocks
; the radar/WebView thread. Settings and paths travel through JSON, not a shell.
; Selects cold/all-OFF or explicitly migrated preferences without starting the
; game monitor. Ordinary developer launches retain the existing host behavior.
MasterStartupMode(args)
{
    launcherOnly := false, resumePreferences := false
    for arg in args
    {
        if (arg = "--launcher-only")
            launcherOnly := true
        if (arg = "--migrated-profile")
            launcherOnly := true, resumePreferences := true
    }
    return Map("launcherOnly", launcherOnly, "resumePreferences", resumePreferences)
}

MasterInit()
{
    global g_masterJob, g_masterBackendExe, g_masterLastLog, g_masterStateRoot
    g_masterJob := 0
    g_masterStateRoot := A_ScriptDir "\state"
    EnvSet("POE2_MASTER_HOME", A_ScriptDir)
    g_masterLastLog := MasterFindLastLog()
    g_masterBackendExe := A_ScriptDir "\backend\publish\Poe2Master.Backend.exe"
}

MasterStateRoot()
{
    global g_masterStateRoot
    return RTrim(g_masterStateRoot != "" ? g_masterStateRoot : A_ScriptDir "\state", "\/")
}
MasterJobsPath() => MasterStateRoot() "\jobs\"

; Recover the newest journal from this app's own jobs folder on the next launch.
MasterFindLastLog(basePath := "")
{
    base := basePath != "" ? RTrim(basePath, "\/") "\" : MasterJobsPath()
    if !DirExist(base)
        return ""
    latest := "", latestTime := ""
    Loop Files, base "*", "D"
    {
        candidate := A_LoopFileFullPath "\operation.jsonl"
        if !FileExist(candidate)
            continue
        modified := FileGetTime(candidate, "M")
        if (latestTime = "" || modified > latestTime)
            latest := candidate, latestTime := modified
    }
    return latest
}

; Enables the existing live monitor in this same window. Startup stays free of
; process attachment until explicitly requested; automated inputs remain off.
MasterEnableMonitor()
{
    global g_launcherOnly, g_updatesPaused, g_autoPilotEnabled, g_autoFlaskEnabled, g_hotkeyGroups, g_hkEvalInterval
    if !g_launcherOnly
        return
    for group in g_hotkeyGroups
        group["enabled"] := 0
    g_autoPilotEnabled := false
    g_autoFlaskEnabled := false
    g_updatesPaused := false
    g_launcherOnly := false
    HotkeysRegisterAll()
    RegisterCombatHotkey()
    RegisterW2STuneHotkeys()
    SetTimer(HotkeysEvaluateTick, g_hkEvalInterval)
    SetTimer(UpdateRadarFast, 50)
    SetTimer(ReadAndShow, 2000)
    SetTimer(EnsureConnected, 2000)
    EnsureConnected()
    WebViewExec('window.masterMonitorEnabled && window.masterMonitorEnabled();')
}

; Starts one backend request at a time. Browse is a native file picker; it does
; not mutate the game. All game guards are repeated inside the backend.
MasterCommand(payload)
{
    global g_masterJob, g_masterBackendExe, g_masterLastLog
    if IsObject(g_masterJob)
        return
    try
    {
        request := JsonFull_Parse(payload)
        if !(request is Map) || !request.Has("command")
            throw Error("Invalid launcher request.")
        command := request["command"]
        if (command = "migration-profile")
        {
            profilePath := A_ScriptDir "\profiles\current-migrated\tiny-full-selection.json"
            profileJson := FileRead(profilePath, "UTF-8")
            if !(JsonFull_Parse(profileJson) is Map)
                throw Error("Migrated profile is invalid.")
            WebViewExec('window.masterReceive({ok:true,migrationProfile:' profileJson '},true);')
            return
        }
        if (command = "browse")
        {
            path := FileSelect(1, , "Select PoE2 Bundles2\_.index.bin", "Game index (*.bin)")
            if (path != "")
                IniWrite(path, _ConfigPath(), "GgpkTools", "lastIndexPath")
            WebViewExec("window.masterReceive(" JsonFull_Stringify(Map("ok", 1, "selectedPath", path)) ");")
            return
        }
        ; Preserve the original JSON types. JsonFull maps booleans/null to AHK
        ; numbers/strings, so reserializing patch settings would corrupt them.
        inputJson := payload
        if (command = "status" && (!request.Has("indexPath") || request["indexPath"] = ""))
            inputJson := JsonFull_Stringify(Map("command", "status", "indexPath", IniRead(_ConfigPath(), "GgpkTools", "lastIndexPath", "")))
        exe := g_masterBackendExe
        if !FileExist(exe)
            throw Error("Unified backend missing. Run scripts\build-launcher.ps1 first.")
        directory := MasterJobsPath() A_NowUTC "-" DllCall("GetCurrentProcessId") "-" A_TickCount
        DirCreate(directory)
        input := directory "\request.json", output := directory "\result.json"
        FileAppend(inputJson, input, "UTF-8-RAW")
        Run('"' exe '" "' input '" "' output '"', A_ScriptDir, "Hide", &pid)
        progressPath := directory "\progress.json"
        if (command = "apply" || command = "restore")
            g_masterLastLog := directory "\operation.jsonl"
        g_masterJob := Map("pid", pid, "output", output, "directory", directory, "progress", progressPath, "lastProgress", "")
        SetTimer(MasterPoll, 200)
    }
    catch as e
    {
        try LogError("MasterCommand", e)
        WebViewExec("window.masterReceive(" JsonFull_Stringify(Map("ok", 0, "error", e.Message)) ");")
    }
}

; The result is emitted atomically by the backend. A vanished process without
; a result is a failure, never a successful apply or restore.
MasterPoll()
{
    global g_masterJob, g_resumePreferences
    if !IsObject(g_masterJob)
        return
    if ProcessExist(g_masterJob["pid"])
    {
        progressPath := g_masterJob["progress"]
        if FileExist(progressPath)
        {
            try
            {
                progress := FileRead(progressPath, "UTF-8")
                if (progress != g_masterJob["lastProgress"])
                {
                    g_masterJob["lastProgress"] := progress
                    WebViewExec("window.masterProgress(JSON.parse(" JsonFull_Stringify(progress) "));")
                }
            }
        }
        return
    }
    SetTimer(MasterPoll, 0)
    try
    {
        result := FileRead(g_masterJob["output"], "UTF-8")
        if !(JsonFull_Parse(result) is Map)
            throw Error("Backend returned invalid JSON.")
        profileMode := IsSet(g_resumePreferences) && g_resumePreferences
        WebViewExec("window.masterReceive(" result "," (profileMode ? "true" : "false") ");")
    }
    catch as e
        WebViewExec("window.masterReceive(" JsonFull_Stringify(Map("ok", 0, "error", "Backend failed: " e.Message)) ");")
    ; Keep requests/results for diagnosis; they contain no credentials.
    g_masterJob := 0
}

; The WebView can read only the operation journal selected internally when the
; backend job started. It never accepts a user-supplied filesystem path.
MasterReadLogs()
{
    global g_masterLastLog
    try
    {
        path := g_masterLastLog
        if (path = "")
        {
            WebViewExec('window.masterLogsReceive({ok:true,logs:"Nenhuma operação de patch foi executada nesta sessão."});')
            return
        }
        base := MasterJobsPath()
        if (SubStr(StrLower(path), 1, StrLen(StrLower(base))) != StrLower(base))
            throw Error("Caminho de log fora da pasta de operações.")
        SplitPath(path, &name)
        if (name != "operation.jsonl")
            throw Error("Arquivo de log inválido.")
        if !FileExist(path)
        {
            WebViewExec('window.masterLogsReceive({ok:true,logs:"A operação começou; ainda não há eventos no log."});')
            return
        }
        logs := FileRead(path, "UTF-8")
        if (StrLen(logs) > 300000)
            logs := "… eventos anteriores omitidos …`n" SubStr(logs, -300000)
        WebViewExec("window.masterLogsReceive(" JsonFull_Stringify(Map("ok", true, "logs", logs)) ");")
    }
    catch as e
        WebViewExec("window.masterLogsReceive(" JsonFull_Stringify(Map("ok", false, "logs", e.Message)) ");")
}
