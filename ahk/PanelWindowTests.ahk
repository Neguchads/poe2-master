#Requires AutoHotkey v2.0
#Warn All, Off
#Include UIHelpers.ahk
#Include BridgeDispatch.ahk

g_testWebViewCall := ""
g_webGui := Gui("-Caption +Resize", "PoE2 Master panel test")
g_webGui.Show("w360 h220")
_testHwnd := g_webGui.Hwnd

try
{
    _DispatchBridgeCall("WinMinimize", [])
    if (WinGetMinMax("ahk_id " _testHwnd) != -1)
        throw Error("Minimize command did not minimize the window")

    _DispatchBridgeCall("WinHideToTray", [])
    if DllCall("IsWindowVisible", "Ptr", _testHwnd, "Int")
        throw Error("Minimize-to-tray command left the panel visible")

    ShowMainWindow()
    if !DllCall("IsWindowVisible", "Ptr", _testHwnd, "Int")
        throw Error("Tray restore helper did not show the panel")

    OpenMainWindowSettings()
    Sleep(350)
    if (g_testWebViewCall != "switchCategory('config')")
        throw Error("Settings helper did not open the configuration category")

    g_webGui.Destroy()
    FileAppend("PASS: taskbar minimize, tray hide/restore and settings route`n", "*")
    ExitApp(0)
}
catch as e
{
    try g_webGui.Destroy()
    FileAppend("FAIL: " e.Message "`n", "**")
    ExitApp(1)
}

WebViewExec(script)
{
    global g_testWebViewCall
    g_testWebViewCall := script
}