# Usage: gg_cap.ps1 -Steps "size;shot:name;click:x,y;move:x,y;wait:ms;key:text;drag:x1,y1,x2,y2"
# Coordinates are window-relative physical px (window 2660x1575 target).
param([string]$Steps)
Add-Type -AssemblyName System.Drawing, System.Windows.Forms
Add-Type @"
using System; using System.Runtime.InteropServices;
public class W {
 [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
 [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
 [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x,int y,int w,int hh,uint f);
 [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
 [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h,int c);
 [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y);
 [DllImport("user32.dll")] public static extern void mouse_event(uint f,int dx,int dy,uint d,UIntPtr e);
 [StructLayout(LayoutKind.Sequential)] public struct RECT {public int L,T,R,B;}
}
"@
[W]::SetProcessDPIAware() | Out-Null
$p = Get-Process SteelSeriesGGClient | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
$h = $p.MainWindowHandle
$out = "c:\Users\KristianEki\Documents\Craft Anything\steelseriesgg\reference\live_captures"
function Rect { $r = New-Object W+RECT; [W]::GetWindowRect($h,[ref]$r) | Out-Null; $r }
foreach ($s in $Steps -split ';') {
  $n,$a = $s -split ':',2
  switch ($n) {
    'size' { [W]::ShowWindow($h,9)|Out-Null; [W]::SetWindowPos($h,[IntPtr]::Zero,0,0,2660,1575,0x44)|Out-Null; [W]::SetForegroundWindow($h)|Out-Null; Start-Sleep -m 800 }
    'wait' { Start-Sleep -m ([int]$a) }
    'move' { $r=Rect; $c=$a -split ','; [W]::SetCursorPos($r.L+[int]$c[0],$r.T+[int]$c[1])|Out-Null; Start-Sleep -m 400 }
    'click' { $r=Rect; $c=$a -split ','; [W]::SetCursorPos($r.L+[int]$c[0],$r.T+[int]$c[1])|Out-Null; Start-Sleep -m 150; [W]::mouse_event(2,0,0,0,[UIntPtr]::Zero); Start-Sleep -m 60; [W]::mouse_event(4,0,0,0,[UIntPtr]::Zero); Start-Sleep -m 700 }
    'wheel' { [W]::mouse_event(0x800,0,0,[BitConverter]::ToUInt32([BitConverter]::GetBytes([int]$a),0),[UIntPtr]::Zero); Start-Sleep -m 600 }
    'down' { [W]::mouse_event(2,0,0,0,[UIntPtr]::Zero); Start-Sleep -m 200 }
    'up' { [W]::mouse_event(4,0,0,0,[UIntPtr]::Zero); Start-Sleep -m 300 }
    'key' { [W]::SetForegroundWindow($h)|Out-Null; [System.Windows.Forms.SendKeys]::SendWait($a); Start-Sleep -m 500 }
    'shot' { [W]::SetForegroundWindow($h)|Out-Null; Start-Sleep -m 300; $r=Rect; $w=$r.R-$r.L; $hh=$r.B-$r.T
      $bmp = New-Object System.Drawing.Bitmap $w,$hh; $g=[System.Drawing.Graphics]::FromImage($bmp)
      $g.CopyFromScreen($r.L,$r.T,0,0,$bmp.Size); $bmp.Save("$out\$a.png"); $g.Dispose(); $bmp.Dispose(); "saved $a ($w x $hh)" }
  }
}

