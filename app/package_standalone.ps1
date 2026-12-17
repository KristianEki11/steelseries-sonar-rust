<#
.SYNOPSIS
Packages the self-contained SteelSeries GG Sonar Rust rebuild into app\dist\
with zero runtime dependency on C:\Program Files\SteelSeries or .NET Sonar.
#>
param(
    [string]$OutDir = (Join-Path $PSScriptRoot "dist")
)

$ErrorActionPreference = "Stop"

$ReleaseExe = Join-Path $PSScriptRoot "target\release\sonar.exe"
$RuntimeSrc = Join-Path $PSScriptRoot "runtime"

if (-not (Test-Path $ReleaseExe)) {
    throw "Missing release binary at $ReleaseExe. Run 'cargo build --release' in app\ first."
}
if (-not (Test-Path $RuntimeSrc)) {
    throw "Missing bundled runtime directory at $RuntimeSrc."
}

if (Test-Path $OutDir) {
    Remove-Item -Path $OutDir -Recurse -Force
}
New-Item -Path $OutDir -ItemType Directory -Force | Out-Null

$ExeDest = Join-Path $OutDir "sonar.exe"
$RuntimeDest = Join-Path $OutDir "runtime"

Copy-Item -Path $ReleaseExe -Destination $ExeDest -Force
Copy-Item -Path $RuntimeSrc -Destination $RuntimeDest -Recurse -Force

$InstallBat = @"
@echo off
echo Installing bundled SteelSeries Sonar WHQL VAD and APO drivers...
"%~dp0sonar.exe" --install-drivers
if %ERRORLEVEL% NEQ 0 (
    echo Driver installation returned error code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)
echo Done. You can now launch sonar.exe.
"@
Set-Content -Path (Join-Path $OutDir "Install-Sonar-Drivers.bat") -Value $InstallBat -Encoding ASCII

$ExeBytes = (Get-Item $ExeDest).Length
$RuntimeFiles = Get-ChildItem -Path $RuntimeDest -Recurse -File
$RuntimeBytes = ($RuntimeFiles | Measure-Object -Property Length -Sum).Sum
$TotalBytes = $ExeBytes + $RuntimeBytes

function Format-MB([double]$Bytes) {
    return "{0:N2} MB" -f ($Bytes / 1MB)
}

Write-Host ""
Write-Host "Standalone Sonar package ready at: $OutDir" -ForegroundColor Green
Write-Host ("  sonar.exe      : {0}" -f (Format-MB $ExeBytes))
Write-Host ("  runtime\ ({0,2} files): {1}" -f $RuntimeFiles.Count, (Format-MB $RuntimeBytes))
Write-Host ("  Total footprint: {0}" -f (Format-MB $TotalBytes))
Write-Host ""
