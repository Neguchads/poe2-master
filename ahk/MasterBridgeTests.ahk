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
    MasterCommand(payload)
    if !IsObject(g_masterJob)
        throw Error("Backend job did not start: " g_bridgeResult)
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
    FileAppend("PASS: async bridge preserves JSON booleans/null and returns catalog`n", "*")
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
