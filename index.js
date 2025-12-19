const { app, BrowserWindow, ipcMain, dialog} = require("electron");
const path = require("path");
const fs = require("fs");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js") // preload script
    }
  });

  win.loadFile("index.html");

  ipcMain.handle("dialog:openFile", async ()=>{
    const {canceled, pathFile} = await dialog.showOpenDialog({
        properties: ["openFile"]
    });
    if(canceled){
        return null;
    }else{
        const content = fs.readFileSync(filePaths[0],'utf-8')
        return content;
    }
  })

  ipcMain.handle("dialog:saveFile", async (event, content) => {
    const { canceled, filePath } = await dialog.showSaveDialog({
        defaultPath: "myfile.txt",
    });
    if (!canceled && filePath) {
        fs.writeFileSync(filePath, content, "utf8");
        return "File saved successfully!";
    } else {
        return "Save canceled";
    }
  });
};

app.whenReady().then(createWindow);
