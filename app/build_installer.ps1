<#
.SYNOPSIS
Packages Sonar-v1.0.0-Portable.zip (containing sonar.exe, runtime\, Install-Sonar.ps1, and Install-Sonar.bat) in app\dist\.
#>
param(
    [string]$Version = "1.0.0"
)

$ErrorActionPreference = "Stop"

$DistDir = Join-Path $PSScriptRoot "dist"
$ExePath = Join-Path $DistDir "sonar.exe"
$RuntimePath = Join-Path $DistDir "runtime"

if (-not (Test-Path $ExePath) -or -not (Test-Path $RuntimePath)) {
    & (Join-Path $PSScriptRoot "package_standalone.ps1") -OutDir $DistDir
}

$InstallPs1 = @'
param([string]$InstallDir = (Join-Path $env:LOCALAPPDATA "Programs\Sonar"))
$ErrorActionPreference = "Stop"

Write-Host "Installing Sonar v__VERSION__ to $InstallDir ..." -ForegroundColor Cyan
if (-not (Test-Path $InstallDir)) {
    New-Item -Path $InstallDir -ItemType Directory -Force | Out-Null
}

Copy-Item -Path (Join-Path $PSScriptRoot "sonar.exe") -Destination (Join-Path $InstallDir "sonar.exe") -Force
Copy-Item -Path (Join-Path $PSScriptRoot "runtime") -Destination (Join-Path $InstallDir "runtime") -Recurse -Force
Copy-Item -Path (Join-Path $PSScriptRoot "Install-Sonar-Drivers.bat") -Destination (Join-Path $InstallDir "Install-Sonar-Drivers.bat") -Force

$ExeDest = Join-Path $InstallDir "sonar.exe"

# Create Start Menu & Desktop shortcuts
$WshShell = New-Object -ComObject WScript.Shell
$StartMenuDir = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs"
foreach ($Dir in @($StartMenuDir, [Environment]::GetFolderPath("Desktop"))) {
    if (Test-Path $Dir) {
        $Shortcut = $WshShell.CreateShortcut((Join-Path $Dir "Sonar.lnk"))
        $Shortcut.TargetPath = $ExeDest
        $Shortcut.WorkingDirectory = $InstallDir
        $Shortcut.Description = "SteelSeries Sonar (Native Rust)"
        $Shortcut.Save()
    }
}

# Register in Add/Remove Programs (HKCU)
$UninstKey = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\SonarRust"
New-Item -Path $UninstKey -Force | Out-Null
Set-ItemProperty -Path $UninstKey -Name "DisplayName" -Value "Sonar (Native Rust)"
Set-ItemProperty -Path $UninstKey -Name "DisplayVersion" -Value "__VERSION__"
Set-ItemProperty -Path $UninstKey -Name "Publisher" -Value "KristianEki11"
Set-ItemProperty -Path $UninstKey -Name "InstallLocation" -Value $InstallDir
Set-ItemProperty -Path $UninstKey -Name "DisplayIcon" -Value $ExeDest
Set-ItemProperty -Path $UninstKey -Name "UninstallString" -Value "powershell.exe -NoProfile -ExecutionPolicy Bypass -Command `"Remove-Item -Path '$InstallDir' -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item -Path '$UninstKey' -Force -ErrorAction SilentlyContinue`""

Write-Host "Checking bundled Sonar VAD/APO drivers..." -ForegroundColor Cyan
$HasVad = Get-PnpDevice -FriendlyName "*Sonar*" -ErrorAction SilentlyContinue
if (-not $HasVad) {
    Write-Host "Installing bundled WHQL Sonar drivers (UAC prompt may appear)..." -ForegroundColor Yellow
    & $ExeDest --install-drivers
}

Write-Host ""
Write-Host "Sonar v__VERSION__ installed successfully!" -ForegroundColor Green
Start-Process -FilePath $ExeDest -WorkingDirectory $InstallDir
'@.Replace("__VERSION__", $Version)

$InstallPs1Path = Join-Path $DistDir "Install-Sonar.ps1"
Set-Content -Path $InstallPs1Path -Value $InstallPs1 -Encoding UTF8

$InstallBatPath = Join-Path $DistDir "Install-Sonar.bat"
$InstallBat = @"
@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Install-Sonar.ps1"
"@
Set-Content -Path $InstallBatPath -Value $InstallBat -Encoding ASCII

$PortableZip = Join-Path $DistDir "Sonar-v$Version-Portable.zip"
if (Test-Path $PortableZip) { Remove-Item -Path $PortableZip -Force }

Compress-Archive -Path $ExePath, $RuntimePath, $InstallPs1Path, $InstallBatPath, (Join-Path $DistDir "Install-Sonar-Drivers.bat") -DestinationPath $PortableZip -Force

$ZipMB = "{0:N2} MB" -f ((Get-Item $PortableZip).Length / 1MB)
Write-Host "Created: $PortableZip ($ZipMB)" -ForegroundColor Green
