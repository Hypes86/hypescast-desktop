const { app, BrowserWindow, Menu, session, desktopCapturer, shell } = require('electron');
const path = require('path');

const APP_URL = 'https://hypescast.onrender.com';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'HypesCast',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#050d1f',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  Menu.setApplicationMenu(null);
  win.loadURL(APP_URL);

  // Links externos abrem no navegador padrão, não dentro do app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith(APP_URL)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  return win;
}

app.whenReady().then(() => {
  // Permite getDisplayMedia (transmitir tela com som) no Electron.
  // Sem isso, o Chromium embutido nega a captura de tela.
  session.defaultSession.setDisplayMediaRequestHandler(
    async (request, callback) => {
      try {
        const sources = await desktopCapturer.getSources({
          types: ['screen', 'window'],
        });
        // Usa a tela principal; o seletor nativo do sistema pode ser
        // adicionado depois se quisermos escolher janela específica.
        const screen = sources.find((s) => s.id.startsWith('screen:')) || sources[0];
        callback({ video: screen, audio: 'loopback' });
      } catch (err) {
        console.error('Falha na captura de tela:', err);
        callback({});
      }
    },
    { useSystemPicker: true }
  );

  // Permissões de mídia (tela/microfone) liberadas para o próprio app.
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowed = ['media', 'display-capture', 'fullscreen'];
    callback(allowed.includes(permission));
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
