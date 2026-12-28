const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('duck', {
  onMood: (callback) => ipcRenderer.on('mood', (_event, data) => callback(data)),
  onProblem: (callback) => ipcRenderer.on('problem', () => callback()),
  quit: () => ipcRenderer.send('quit'),
  openStats: () => ipcRenderer.send('open-stats'),
});
