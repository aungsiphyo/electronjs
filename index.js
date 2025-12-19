const { app, BrowserWindow, ipcMain} = require("electron");
const path = require("path");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js") // preload script
    }
  });

  win.loadFile("index.html");

  ipcMain.on("message-from-ui", (event, msg) => {
    console.log("From UI:", msg);

    event.reply("message-from-main", "Hello from Main");
  });
};

app.whenReady().then(createWindow);
