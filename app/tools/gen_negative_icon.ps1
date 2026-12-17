<#
.SYNOPSIS
Generates negative-color SteelSeries icon assets:
  - app\assets\sonar_negative.ico (5-entry ICO: 16, 24, 32, 48 DIBs + 256 PNG)
  - app\assets\sonar_negative_64.png (64x64 RGBA PNG for eframe window/taskbar icon)
#>
param(
    [string]$SourceIco = "C:\Program Files\SteelSeries\GG\shared\assets\toastImages\ss_logo.ico",
    [string]$OutDir = (Join-Path (Split-Path $PSScriptRoot -Parent) "assets")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path $SourceIco)) {
    throw "Source SteelSeries icon not found: $SourceIco"
}
if (-not (Test-Path $OutDir)) {
    New-Item -Path $OutDir -ItemType Directory -Force | Out-Null
}

$raw = [System.IO.File]::ReadAllBytes($SourceIco)
$count = [BitConverter]::ToUInt16($raw, 4)

$entries = @()
for ($i = 0; $i -lt $count; $i++) {
    $dirOff = 6 + $i * 16
    $dirBytes = New-Object byte[] 16
    [Array]::Copy($raw, $dirOff, $dirBytes, 0, 16)

    $w = if ($dirBytes[0] -eq 0) { 256 } else { [int]$dirBytes[0] }
    $h = if ($dirBytes[1] -eq 0) { 256 } else { [int]$dirBytes[1] }
    $size = [BitConverter]::ToUInt32($dirBytes, 8)
    $offset = [BitConverter]::ToUInt32($dirBytes, 12)

    $imgBytes = New-Object byte[] $size
    [Array]::Copy($raw, $offset, $imgBytes, 0, $size)

    $isPng = ($imgBytes.Length -ge 8 -and $imgBytes[0] -eq 0x89 -and $imgBytes[1] -eq 0x50 -and $imgBytes[2] -eq 0x4E -and $imgBytes[3] -eq 0x47)
    if ($isPng) {
        $msIn = New-Object System.IO.MemoryStream(, $imgBytes)
        $bmp = [System.Drawing.Bitmap]::new($msIn)
        $neg = New-Object System.Drawing.Bitmap($bmp.Width, $bmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        for ($y = 0; $y -lt $bmp.Height; $y++) {
            for ($x = 0; $x -lt $bmp.Width; $x++) {
                $px = $bmp.GetPixel($x, $y)
                if ($px.A -gt 0) {
                    $neg.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($px.A, 255 - $px.R, 255 - $px.G, 255 - $px.B))
                } else {
                    $neg.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
                }
            }
        }
        $msOut = New-Object System.IO.MemoryStream
        $neg.Save($msOut, [System.Drawing.Imaging.ImageFormat]::Png)
        $imgBytes = $msOut.ToArray()

        # Also emit 64x64 RGBA PNG for eframe ViewportBuilder::with_icon
        $bmp64 = New-Object System.Drawing.Bitmap(64, 64, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $gfx = [System.Drawing.Graphics]::FromImage($bmp64)
        $gfx.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $gfx.DrawImage($neg, 0, 0, 64, 64)
        $gfx.Dispose()
        $bmp64.Save((Join-Path $OutDir "sonar_negative_64.png"), [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp64.Dispose()

        $msOut.Dispose()
        $neg.Dispose()
        $bmp.Dispose()
        $msIn.Dispose()
    } else {
        $biSize = [BitConverter]::ToUInt32($imgBytes, 0)
        $bpp = [BitConverter]::ToUInt16($imgBytes, 14)
        if ($biSize -eq 40 -and $bpp -eq 32) {
            $pixelCount = $w * $h
            for ($p = 0; $p -lt $pixelCount; $p++) {
                $po = 40 + $p * 4
                $a = $imgBytes[$po + 3]
                if ($a -gt 0) {
                    $imgBytes[$po]     = [byte](255 - $imgBytes[$po])
                    $imgBytes[$po + 1] = [byte](255 - $imgBytes[$po + 1])
                    $imgBytes[$po + 2] = [byte](255 - $imgBytes[$po + 2])
                }
            }
        }
    }

    $entries += [PSCustomObject]@{
        Dir  = $dirBytes
        Data = $imgBytes
    }
}

$outMs = New-Object System.IO.MemoryStream
$bw = New-Object System.IO.BinaryWriter($outMs)
# Header: 0, 1 (ICO), count
$bw.Write([uint16]0)
$bw.Write([uint16]1)
$bw.Write([uint16]$entries.Count)

$curOffset = 6 + $entries.Count * 16
foreach ($e in $entries) {
    $d = $e.Dir
    [BitConverter]::GetBytes([uint32]$e.Data.Length).CopyTo($d, 8)
    [BitConverter]::GetBytes([uint32]$curOffset).CopyTo($d, 12)
    $bw.Write($d)
    $curOffset += $e.Data.Length
}
foreach ($e in $entries) {
    $bw.Write($e.Data)
}
$bw.Flush()

$icoOut = Join-Path $OutDir "sonar_negative.ico"
[System.IO.File]::WriteAllBytes($icoOut, $outMs.ToArray())
$bw.Dispose()
$outMs.Dispose()

Write-Host "Generated $icoOut ($((Get-Item $icoOut).Length) bytes)"
Write-Host "Generated $(Join-Path $OutDir 'sonar_negative_64.png')"
