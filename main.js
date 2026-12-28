const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');
const config = require('./config.json');
const { isDistracting, nextMood, faceFor } = require('./mood');
const { watch } = require('./watcher');

let stop = () => {};

app.whenReady().then(() => {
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
        const distracted = isDistracting(activeWindow, config.distractions);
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
