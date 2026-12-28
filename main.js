const { app, BrowserWindow, ipcMain, screen, shell, powerMonitor } = require('electron');
const path = require('path');
const config = require('./config.json');
const { isDistracting, nextMood, faceFor } = require('./mood');
const { watch } = require('./watcher');
const { dayKey, record, load, save } = require('./stats');
const server = require('./server');

let stop = () => {};

app.whenReady().then(async () => {
  const statsFile = path.join(app.getPath('userData'), 'stats.json');
  const stats = load(statsFile);
  const statsPage = await server.start(() => stats);
  ipcMain.on('open-stats', () => shell.openExternal(statsPage));

  const { x, y, width, height } = screen.getPrimaryDisplay().workArea;
  const win = new BrowserWindow({
    width: 220,
    height: 260,
    x: x + width - 240,
    y: y + height - 280,
    frame: false,
    transparent: true,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.loadFile('index.html');

  let mood = 100;
  win.webContents.once('did-finish-load', () => {
    stop = watch(
      config.secondsBetweenChecks,
      (activeWindow) => {
        const distraction = config.distractions.find((word) => isDistracting(activeWindow, [word]));
        const distracted = Boolean(distraction);
        // Don't count time when you've walked away from the computer.
        if (distracted || powerMonitor.getSystemIdleTime() < 300) {
          record(stats, dayKey(), config.secondsBetweenChecks, distraction);
          save(statsFile, stats);
        }
        mood = nextMood(mood, distracted, config);
        if (!win.isDestroyed()) win.webContents.send('mood', { mood, face: faceFor(mood) });
      },
      (error) => {
        console.error(error.message);
        if (!win.isDestroyed()) win.webContents.send('problem');
      }
    );
  });
});

ipcMain.on('quit', () => app.quit());
app.on('window-all-closed', () => app.quit());
app.on('will-quit', () => stop());
