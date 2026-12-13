param(
    [string]$Dotnet = 'dotnet',
    [string]$Node = 'node',
    [string]$Npm = 'npm.cmd',
    [Parameter(Mandatory=$true)][string]$OodlePath,
    [Parameter(Mandatory=$true)][string]$AutoHotkeyPath
)
$ErrorActionPreference='Stop'
$repoRoot=Split-Path -Parent $PSScriptRoot

# AutoHotkey is a GUI-subsystem executable. Wait explicitly and inspect its
# process exit code rather than inheriting the previous console command's code.
function Invoke-AhkCheck([string]$TestPath) {
    $jobRoot=Join-Path ([IO.Path]::GetTempPath()) ('poe2-ahk-check-'+[Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $jobRoot | Out-Null
    $process=Start-Process -FilePath $AutoHotkeyPath -ArgumentList @('/ErrorStdOut',$TestPath) -WindowStyle Hidden -Wait -PassThru -RedirectStandardOutput "$jobRoot/stdout.txt" -RedirectStandardError "$jobRoot/stderr.txt"
    Get-Content -LiteralPath "$jobRoot/stdout.txt"
    Get-Content -LiteralPath "$jobRoot/stderr.txt"
    if($process.ExitCode -ne 0){throw "AHK check failed: $TestPath (exit $($process.ExitCode))"}
}
Push-Location $repoRoot
try {
    & $Dotnet test vendor/PoeRedux/PoeRedux.Tests -c Release "-p:OodlePath=$OodlePath" --nologo
    if($LASTEXITCODE -ne 0){throw 'Engine tests failed.'}
    & $Dotnet test backend/Poe2Master.Tests -c Release "-p:OodlePath=$OodlePath" --nologo
    if($LASTEXITCODE -ne 0){throw 'Integration tests failed.'}
    Invoke-AhkCheck 'ahk/BindingRegressionTests.ahk'
    Invoke-AhkCheck 'ahk/AutomationSafetyTests.ahk'
    & $Node --check ui/master-launcher.js
    if($LASTEXITCODE -ne 0){throw 'UI syntax failed.'}
    & $Node --check ui/pt-br-secondary-menu.js
    if($LASTEXITCODE -ne 0){throw 'Secondary panel localization syntax failed.'}
    # Publish the exact backend whose catalog the DOM suite consumes.
    & $PSScriptRoot/build-launcher.ps1 -Dotnet $Dotnet -OodlePath $OodlePath
    Invoke-AhkCheck 'ahk/MasterBridgeTests.ahk'
    Invoke-AhkCheck 'ahk/PanelWindowTests.ahk'
    Push-Location ui
    try {
        & $Npm ci --ignore-scripts --no-audit --no-fund
        if($LASTEXITCODE -ne 0){throw 'UI dependency restore failed.'}
        & $Npm test
        if($LASTEXITCODE -ne 0){throw 'UI tests failed.'}
    } finally {Pop-Location}
    git diff --check
    if($LASTEXITCODE -ne 0){throw 'Whitespace check failed.'}
    Write-Output 'PASS: launcher engine, integration, AHK, UI and whitespace checks.'
} finally {Pop-Location}
