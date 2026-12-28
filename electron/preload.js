const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('dayforgeDesktop', {
  isDesktop: true,
  platform: process.platform,
  loadData: () => ipcRenderer.invoke('dayforge:load-data'),
  saveData: contents => ipcRenderer.invoke('dayforge:save-data', contents)
});
