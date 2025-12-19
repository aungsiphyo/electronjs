const {app,BrowserWindow} = require("electron");

let mainWindow;
const createWindow = () =>{
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
    })

    mainWindow.loadFile("index.html");
    mainWindow.webContents.openDevTools();

    mainWindow.on("closed",()=>{
        mainWindow = null;
    })
    createSecondWindow();
}

const createSecondWindow = () => {
    const win = new BrowserWindow({
        width: 500,
        height: 400,
    });

    win.loadURL("https://www.google.com")
}

app.whenReady().then(createWindow);

app.on("window-all-closed",()=>{
    if(process.platform != "darwin"){
        app.quit();
    }
})

app.on("activate",()=>{
    if(mainWindow==null){
        createWindow();
    }
})