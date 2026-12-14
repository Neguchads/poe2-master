param(
    [Parameter(Mandatory=$true)][string]$PackagePath,
    [string]$TargetPath,
    [string]$DesktopShortcutName = 'PoE2 Master - teste.lnk'
)
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$source = (Resolve-Path -LiteralPath $PackagePath).Path.TrimEnd('\')
if (!(Test-Path -LiteralPath (Join-Path $source 'Launcher.cmd'))) { throw 'PackagePath must contain Launcher.cmd.' }
if ([string]::IsNullOrWhiteSpace($TargetPath)) { $TargetPath = Join-Path $repoRoot 'dist\portable' }
$target = [IO.Path]::GetFullPath($TargetPath).TrimEnd('\')
if ($target -eq $source) { throw 'PackagePath and TargetPath must be different.' }
if (!(Test-Path -LiteralPath $target)) { New-Item -ItemType Directory -Path $target -Force | Out-Null }

$targetExe = Join-Path $target 'runtime\AutoHotkey\AutoHotkey64.exe'
$running = Get-CimInstance Win32_Process -Filter "Name = 'AutoHotkey64.exe'" |
    Where-Object { $_.ExecutablePath -and [IO.Path]::GetFullPath($_.ExecutablePath) -ieq $targetExe }
if ($running) { throw 'Close the portable PoE2 Master before updating it.' }

$excludedDirs = @('state','profiles','logs','backups','.upstream_cache','sessions','hotkeys_export')
$excludedFiles = @('poeformance_config.ini','gamehelper_config.ini','alerts.ini','hotkeys.json','.mcp.json','offset_history.json','last_known_patch.txt')
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupRoot = Join-Path $target "backups\portable-update-$stamp"
$filesToCopy = Get-ChildItem -LiteralPath $source -File -Recurse | Where-Object {
    $relative = [IO.Path]::GetRelativePath($source, $_.FullName)
    $parts = $relative -split '[\\/]'
    ($parts | Where-Object { $_ -in $excludedDirs }).Count -eq 0 -and $_.Name -notin $excludedFiles
}
foreach ($file in $filesToCopy) {
    $relative = [IO.Path]::GetRelativePath($source, $file.FullName)
    $installedFile = Join-Path $target $relative
    if (Test-Path -LiteralPath $installedFile -PathType Leaf) {
        $sourceHash = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash
        $installedHash = (Get-FileHash -LiteralPath $installedFile -Algorithm SHA256).Hash
        if ($sourceHash -ne $installedHash) {
            $backupFile = Join-Path $backupRoot $relative
            New-Item -ItemType Directory -Path (Split-Path -Parent $backupFile) -Force | Out-Null
            Copy-Item -LiteralPath $installedFile -Destination $backupFile
        }
    }
}

# Data tables may also contain user-maintained loot prices. Install missing package data, but preserve
# existing copies so a launcher update never overwrites a user's edits to those tables.
$dataSource = Join-Path $source 'data'
if (Test-Path -LiteralPath $dataSource -PathType Container) {
    Get-ChildItem -LiteralPath $dataSource -File -Recurse | ForEach-Object {
        $relative = [IO.Path]::GetRelativePath($source, $_.FullName)
        $installedFile = Join-Path $target $relative
        if (!(Test-Path -LiteralPath $installedFile -PathType Leaf)) {
            New-Item -ItemType Directory -Path (Split-Path -Parent $installedFile) -Force | Out-Null
            Copy-Item -LiteralPath $_.FullName -Destination $installedFile
        }
    }
}

$excludePaths = foreach ($name in $excludedDirs) {
    $candidate = Join-Path $source $name
    if (Test-Path -LiteralPath $candidate -PathType Container) { $candidate }
}
$copyArgs = @($source,$target,'/E','/COPY:DAT','/DCOPY:DAT','/R:1','/W:1','/NFL','/NDL','/NJH','/NJS','/NP')
if (@($excludePaths).Count) { $copyArgs += '/XD'; $copyArgs += @($excludePaths) }
if ($excludedFiles.Count) { $copyArgs += '/XF'; $copyArgs += $excludedFiles }
& robocopy @copyArgs
if ($LASTEXITCODE -ge 8) { throw "Portable package copy failed (robocopy exit $LASTEXITCODE)." }

foreach ($file in $filesToCopy) {
    $relative = [IO.Path]::GetRelativePath($source, $file.FullName)
    $installedFile = Join-Path $target $relative
    if (!(Test-Path -LiteralPath $installedFile -PathType Leaf)) { throw "Missing installed package file: $relative" }
    if ((Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $installedFile -Algorithm SHA256).Hash) {
        throw "Installed package hash mismatch: $relative"
    }
}

New-Item -ItemType Directory -Path (Join-Path $target 'state') -Force | Out-Null
$desktop = [Environment]::GetFolderPath([Environment+SpecialFolder]::DesktopDirectory)
$shortcutPath = Join-Path $desktop $DesktopShortcutName
if (Test-Path -LiteralPath $shortcutPath) {
    $shortcutBackup = Join-Path $backupRoot ('desktop\' + $DesktopShortcutName)
    New-Item -ItemType Directory -Path (Split-Path -Parent $shortcutBackup) -Force | Out-Null
    Copy-Item -LiteralPath $shortcutPath -Destination $shortcutBackup -Force
}
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = Join-Path $target 'Launcher.cmd'
$shortcut.WorkingDirectory = $target
$shortcut.Description = 'PoE2 Master portátil em B:\Mods\POE2'
$icon = Join-Path $target 'ui\master-icon.ico'
if (Test-Path -LiteralPath $icon) { $shortcut.IconLocation = "$icon,0" }
$shortcut.Save()
Write-Output "Portable package synchronized: $target"
Write-Output "Desktop shortcut updated: $shortcutPath"
if (Test-Path -LiteralPath $backupRoot) { Write-Output "Changed-file backup: $backupRoot" }
