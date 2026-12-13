#Requires AutoHotkey v2.0
#Warn All, Off
#Include CustomHotkeys.ahk
#Include LocalApiServer.ahk
#Include JsonFull.ahk

; Exercises the actual input gates with synthetic state. No game process is
; opened and no input is sent; every negative case must fail closed.
HotkeysInit()
g_isConnected := true
g_updatesPaused := false
g_radarLastSnapTick := A_TickCount
g_radarLastSnap := Map("inGameState", Map())
try
{
    Check(!!_HotkeysSnap(), "fresh connected snapshot")
    g_isConnected := false
    Check(!_HotkeysSnap(), "disconnected snapshot blocked")
    g_isConnected := true
    g_updatesPaused := true
    Check(!_HotkeysSnap(), "paused snapshot blocked")
    g_updatesPaused := false
    g_radarLastSnapTick := A_TickCount - 2000
    Check(!_HotkeysSnap(), "stale snapshot blocked")
    g_radarLastSnapTick := A_TickCount
    g_hkFlaskCacheTick := 0
    r := _HotkeysOutputReadiness(Map("output", Map("kind", "flask", "slot", 1)))
    Check(!r["ready"], "unreadable flask is not ready")
    g_isConnected := false
    Check(!_HotkeysPassesGuards(Map("focusOnly", 0, "safeZoneDisabled", 0)), "input guard blocks disconnected state")
    g_autoPilotEnabled := false
    g_autoPilotState := "idle", g_autoPilotReason := "disabled"
    g_combatLastReason := "idle", g_exploreLastReason := "idle", g_lootLastReason := "idle"
    api := JsonFull_Parse(_LocalApiBuildStateJson())
    Check(!api["inGame"] && !api["fresh"], "API rejects stale disconnected game state")
    g_isConnected := true
    g_radarLastSnapTick := A_TickCount - 2000
    api := JsonFull_Parse(_LocalApiBuildStateJson())
    Check(!api["inGame"] && !api["fresh"], "API rejects old connected game state")
    FileAppend("PASS: 8 automation safety cases`n", "*")
    ExitApp(0)
}
catch as e
{
    FileAppend("FAIL: " e.Message "`n", "**")
    ExitApp(1)
}

; A failed invariant terminates this test with a nonzero exit code.
Check(value, label)
{
    if !value
        throw Error(label)
}
