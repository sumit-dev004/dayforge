const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const appPage = path.resolve(__dirname, '..', 'dayforge_plus_offline_planner-v3.html');
const appPageUrl = pathToFileURL(appPage).href;
const dataFile = path.join(app.getPath('userData'), 'dayforge-data.json');
const appIcon = path.resolve(__dirname, '..', 'build', 'icon.png');
let saveQueue = Promise.resolve();

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAppUserModelId('com.dayforge.planner');

  function assertTrustedSender(event) {
    if (!event.senderFrame || event.senderFrame.url !== appPageUrl) {
      throw new Error('Dayforge storage is only available to the app window.');
    }
  }

  ipcMain.handle('dayforge:load-data', async event => {
    assertTrustedSender(event);
    try {
      const contents = await fs.readFile(dataFile, 'utf8');
      const data = JSON.parse(contents);
      if (!data || typeof data !== 'object' || Array.isArray(data)
          || !data.days || typeof data.days !== 'object' || Array.isArray(data.days)) {
        throw new Error('The saved file is not a valid Dayforge data file.');
      }
      return data;
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw new Error(`Could not read the Dayforge data file: ${error.message}`);
    }
  });

  ipcMain.handle('dayforge:save-data', async (event, contents) => {
    assertTrustedSender(event);
    if (typeof contents !== 'string') {
      throw new Error('Dayforge data must be saved as JSON text.');
    }
    let data;
    try {
      data = JSON.parse(contents);
    } catch {
      throw new Error('Dayforge could not save invalid JSON data.');
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)
        || !data.days || typeof data.days !== 'object' || Array.isArray(data.days)) {
      throw new Error('Dayforge could not save an invalid data file.');
    }

    const write = saveQueue.then(async () => {
      await fs.mkdir(path.dirname(dataFile), { recursive: true });
      const temporaryFile = `${dataFile}.tmp`;
      await fs.writeFile(temporaryFile, contents, 'utf8');
      await fs.rename(temporaryFile, dataFile);
    });
    saveQueue = write.catch(() => {});
    await write;
    return true;
  });

  function createWindow() {
    const window = new BrowserWindow({
      width: 1280,
      height: 820,
      minWidth: 800,
      minHeight: 600,
      title: 'Dayforge',
      icon: appIcon,
      autoHideMenuBar: true,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true
      }
    });

    window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    window.webContents.on('will-navigate', (event, url) => {
      if (url !== appPageUrl) event.preventDefault();
    });
    window.once('ready-to-show', () => window.show());
    window.loadFile(appPage);
  }

  app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('second-instance', () => {
    const [window] = BrowserWindow.getAllWindows();
    if (window) {
      if (window.isMinimized()) window.restore();
      window.focus();
    }
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
