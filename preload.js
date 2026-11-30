const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('buddy', {
  // buddy strip
  onSettings: (cb) => ipcRenderer.on('settings', (e, s) => cb(s)),
  onTestWhip: (cb) => ipcRenderer.on('test-whip', () => cb()),
  onCelebrate: (cb) => ipcRenderer.on('celebrate', (e, info) => cb(info)),
  onResetPositions: (cb) => ipcRenderer.on('reset-positions', () => cb()),
  setIgnoreMouse: (ignore) => ipcRenderer.send('set-ignore-mouse', ignore),
  onReturnIcons: (cb) => ipcRenderer.on('return-icons', () => cb()),
  onPause: (cb) => ipcRenderer.on('pause', (e, p) => cb(p)),
  stealIcon: (exclude) => ipcRenderer.invoke('steal-icon', exclude),
  openPath: (p) => ipcRenderer.send('open-path', p),
  positions: (pos) => ipcRenderer.send('positions', pos),
  progress: (ev) => ipcRenderer.send('progress', ev),
  // wardrobe
  getState: () => ipcRenderer.invoke('get-state'),
  onState: (cb) => ipcRenderer.on('state', (e, s) => cb(s)),
  equip: (id) => ipcRenderer.send('equip', id)
});
