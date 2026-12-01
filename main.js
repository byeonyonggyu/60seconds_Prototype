const { app, BrowserWindow, Menu } = require('electron');
const path = require('node:path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// Portable extraction paths change; keep saves in a stable Windows user folder.
app.setPath('userData', path.join(app.getPath('appData'), 'BoilingLivingRoom'));
let window;
function createWindow() {
  Menu.setApplicationMenu(null);
  window = new BrowserWindow({
    width: 1280, height: 720, useContentSize: true,
    minWidth: 800, minHeight: 600,
    title: '임계점의 거실', backgroundColor: '#101719',
    icon: path.join(__dirname, 'assets', 'game-icon.ico'),
    autoHideMenuBar: true, show: false,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true }
  });
  window.setMenuBarVisibility(false);
  const notifyFullscreen = value => window.webContents.executeJavaScript(`window.dispatchEvent(new CustomEvent('electron-fullscreen-change',{detail:${value}}))`).catch(() => {});
  window.on('enter-full-screen', () => notifyFullscreen(true));
  window.on('leave-full-screen', () => notifyFullscreen(false));
  window.webContents.on('before-input-event', (event, input) => {
    if (input.key === 'F11') {
      event.preventDefault();
      if (input.type === 'keyDown' && !input.isAutoRepeat) window.setFullScreen(!window.isFullScreen());
    }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', event => event.preventDefault());
  window.once('ready-to-show', () => window.show());
  window.loadFile(path.join(__dirname, 'index.html'));
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    if (window && !window.isDestroyed()) {
      if (window.isMinimized()) window.restore();
      window.show(); window.focus();
    }
  });
  app.whenReady().then(() => { app.setAppUserModelId('com.boilinglivingroom.game'); createWindow(); });
  app.on('window-all-closed', () => app.quit());
}
