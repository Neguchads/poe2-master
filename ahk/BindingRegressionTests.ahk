#Requires AutoHotkey v2.0
#Warn All, Off
#Include AutoFlask.ahk

; Exercises the active-section regression without a running game or injected input.
; Uses a private temporary INI and returns a process exit code for automation.
fixturePath := A_Temp "\poeformance-bindings-" DllCall("GetCurrentProcessId", "UInt") ".ini"
try
{
    fixture := "[GENERAL]`nuser_input_mode=mouse_and_keyboard`n[ACTION_KEYS]`nuse_flask_in_slot1=81`nuse_flask_in_slot2=69`n[WASD_ACTION_KEYS]`nuse_flask_in_slot1=49`nuse_flask_in_slot2=50`n"
    FileAppend(fixture, fixturePath, "UTF-8")
    CheckBindings(fixturePath, "q", "e", "mouse mode ignores later WASD bindings")
    FileDelete(fixturePath)
    FileAppend(StrReplace(fixture, "mouse_and_keyboard", "wasd"), fixturePath, "UTF-8")
    CheckBindings(fixturePath, "1", "2", "WASD mode selects WASD bindings")
    FileDelete(fixturePath)
    FileAppend("flask1=DIK_Q`nflask2=KEY_E`n", fixturePath, "UTF-8")
    CheckBindings(fixturePath, "Q", "E", "legacy unsectioned bindings remain supported")
    FileAppend("PASS: 3 binding regression cases`n", "*")
    ExitApp(0)
}
catch as err
{
    FileAppend("FAIL: " err.Message "`n", "*")
    ExitApp(1)
}
finally
{
    if FileExist(fixturePath)
        FileDelete(fixturePath)
}

; Loads one fixture and checks both flask keys. No game process is accessed.
; Throws on an unexpected binding, otherwise returns normally.
CheckBindings(path, expectedLife, expectedMana, label)
{
    global g_flaskKeyBySlot
    if !LoadFlaskHotkeysFromConfig(path)
        throw Error(label ": no bindings loaded")
    if (g_flaskKeyBySlot[1] != expectedLife || g_flaskKeyBySlot[2] != expectedMana)
        throw Error(label ": got " g_flaskKeyBySlot[1] "/" g_flaskKeyBySlot[2])
}
