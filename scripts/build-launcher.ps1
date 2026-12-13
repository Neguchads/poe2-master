param(
    [string]$Dotnet = 'dotnet',
    [Parameter(Mandatory=$true)][string]$OodlePath,
    [string]$AutoHotkeyPath,
    [switch]$Package
)
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$nativeDll = (Resolve-Path -LiteralPath $OodlePath).Path
if ([IO.Path]::GetFileName($nativeDll) -ne 'oo2core.dll') { throw 'Supply your legally obtained oo2core.dll.' }
Push-Location $repoRoot
try {
    & $Dotnet publish backend/Poe2Master.Backend -c Release -r win-x64 --self-contained true -o backend/publish --nologo
    if ($LASTEXITCODE -ne 0) { throw 'Backend build failed.' }
    Copy-Item -LiteralPath $nativeDll -Destination backend/publish/oo2core.dll
    if ($Package) {
        if (!(Test-Path -LiteralPath $AutoHotkeyPath -PathType Leaf)) { throw 'AutoHotkey64.exe v2 is required to package.' }
        # The staging directory is additive; never recursively delete a user path.
        $packageRoot = Join-Path $repoRoot ('dist/PoE2-Master-' + (Get-Date -Format yyyyMMdd-HHmmss))
        New-Item -ItemType Directory -Path $packageRoot -Force | Out-Null
        foreach ($name in @('InGameStateMonitor.ahk','Launcher.cmd','Lib','ahk','data','mcp-server','LICENSE','THIRD-PARTY-NOTICES.md','docs')) {
            Copy-Item -LiteralPath (Join-Path $repoRoot $name) -Destination $packageRoot -Recurse
        }
        New-Item -ItemType Directory -Path "$packageRoot/backend/publish","$packageRoot/runtime/AutoHotkey" -Force | Out-Null
        New-Item -ItemType Directory -Path "$packageRoot/ui" -Force | Out-Null
        Get-ChildItem -LiteralPath ui -File | Where-Object Name -NotLike 'package*.json' | Copy-Item -Destination "$packageRoot/ui"
        Copy-Item -Path backend/publish/* -Destination "$packageRoot/backend/publish" -Recurse
        Copy-Item -LiteralPath $AutoHotkeyPath -Destination "$packageRoot/runtime/AutoHotkey/AutoHotkey64.exe"
        $ahkLicense = Join-Path (Split-Path -Parent $AutoHotkeyPath) 'license.txt'
        if (Test-Path -LiteralPath $ahkLicense) { Copy-Item -LiteralPath $ahkLicense -Destination "$packageRoot/runtime/AutoHotkey/license.txt" }
        Copy-Item -LiteralPath backend/LICENSE -Destination "$packageRoot/backend/LICENSE"
        Copy-Item -LiteralPath vendor/PoeRedux/LICENSE -Destination "$packageRoot/PoeRedux-LICENSE.txt"
        Copy-Item -LiteralPath vendor/tiny-poe2smoother-LICENSE -Destination "$packageRoot/tiny-poe2smoother-LICENSE.txt"
        Write-Output $packageRoot
    }
} finally { Pop-Location }
