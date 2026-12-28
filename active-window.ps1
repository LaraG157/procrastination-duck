# Windows: prints "process | window title" for the window in front, forever.
param([int]$Seconds = 3)
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public class Win {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int max);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint id);
}
"@
while ($true) {
  $handle = [Win]::GetForegroundWindow()
  $title = New-Object System.Text.StringBuilder 512
  [void][Win]::GetWindowText($handle, $title, 512)
  $id = 0
  [void][Win]::GetWindowThreadProcessId($handle, [ref]$id)
  $name = (Get-Process -Id $id -ErrorAction SilentlyContinue).ProcessName
  [Console]::WriteLine("$name | $title")
  Start-Sleep -Seconds $Seconds
}
