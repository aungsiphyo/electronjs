const { app, BrowserWindow, ipcMain, Notification, Tray, Menu, globalShortcut, clipboard } = require("electron");
const path = require("path");

// Copy text
clipboard.writeText("Hello Clipboard");

// Read text
const text = clipboard.readText();
console.log("Clipboard contains:", text);

let mainWindow;
let tray;

function showNotification() {
    new Notification({
        title: "A2 Electron Notification",
        body: "Hello noti from electron"
    }).show();
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs")
        }
    });

    mainWindow.loadURL("http://localhost:5173");

    ipcMain.on("ping", () => {
        console.log("Ping from React");
    });
}

app.whenReady().then(() => {
    createWindow();
    showNotification();

    tray = new Tray(path.join(__dirname, "../src/assets/computer.png"));
    const contextMenu = Menu.buildFromTemplate([
        { label: "Show app", click: () => mainWindow.show() },
        { label: "Quit", click: () => app.quit() }
    ]);
    tray.setToolTip("My A2 App");
    tray.setContextMenu(contextMenu);

    globalShortcut.register("CommandOrControl+X",()=>{
        console.log("Ctrl + X pressed..")
    })
});
