import { app, BrowserWindow } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
const win = new BrowserWindow({
  width: 420,
  height: 700,
  minWidth: 420,
  minHeight: 700,
  resizable: false,
  maximizable: false,
  fullscreenable: false,
  title: "Calculator+",
  icon: path.join(__dirname, 'assets', 'icon.ico')
});

  win.setMenuBarVisibility(false);
  win.center();
  

win.loadFile(path.join(process.cwd(), 'dist', 'index.html'));
}

app.whenReady().then(createWindow);