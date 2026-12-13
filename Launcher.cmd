@echo off
setlocal
cd /d "%~dp0"
if not exist "runtime\AutoHotkey\AutoHotkey64.exe" (
  echo AutoHotkey v2 runtime missing. See docs\poe2\INSTALAR-REMOVER.md.
  pause
  exit /b 1
)
start "" "runtime\AutoHotkey\AutoHotkey64.exe" /ErrorStdOut "%~dp0InGameStateMonitor.ahk" --launcher-only
