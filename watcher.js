// Finds out which window is in front, on Windows or Mac.
const { spawn, execFile } = require('child_process');
const path = require('path');
const readline = require('readline');

const MAC_SCRIPT = `
tell application "System Events"
  set frontApp to first application process whose frontmost is true
  set appName to name of frontApp
  set windowTitle to ""
  try
    set windowTitle to name of front window of frontApp
  end try
end tell
return appName & " | " & windowTitle
`;

// Calls onWindow(text) every few seconds. Returns a function that stops it.
function watch(seconds, onWindow, onError) {
  if (process.platform === 'win32') {
    const child = spawn('powershell.exe', [
      '-NoProfile', '-ExecutionPolicy', 'Bypass',
      '-File', path.join(__dirname, 'active-window.ps1'),
      '-Seconds', String(seconds),
    ], { windowsHide: true });
    readline.createInterface({ input: child.stdout }).on('line', onWindow);
    child.on('error', onError);
    child.stderr.on('data', (data) => onError(new Error(String(data))));
    return () => child.kill();
  }

  if (process.platform === 'darwin') {
    const timer = setInterval(() => {
      execFile('osascript', ['-e', MAC_SCRIPT], (error, stdout) => {
        if (error) onError(error);
        else onWindow(stdout.trim());
      });
    }, seconds * 1000);
    return () => clearInterval(timer);
  }

  onError(new Error('Only Windows and Mac are supported'));
  return () => {};
}

module.exports = { watch };
