// Gridiron '56 desktop app: one window that runs the same index.html as the website.
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");
let win = null;
if (!app.requestSingleInstanceLock()) app.quit();
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1440, height: 860, minWidth: 900, minHeight: 600, show: false, backgroundColor: "#0a101b",
    title: "Gridiron '56", icon: path.join(__dirname, "game", "icon-512.png"),
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true },
  });
  win.maximize();
  win.once("ready-to-show", () => win.show());
  win.loadFile(path.join(__dirname, "game", "index.html"));
  // F11 or Alt+Enter: full screen
  win.webContents.on("before-input-event", (e, k) => {
    if (k.type === "keyDown" && (k.key === "F11" || (k.alt && k.key === "Enter"))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  // the game never leaves its own page; web links open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file://")) e.preventDefault(); });
});
app.on("window-all-closed", () => app.quit());
