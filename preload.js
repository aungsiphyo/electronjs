const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
    sendMessage: (msg) => ipcRenderer.send("message-from-ui", msg),
    receiveMessage: (callback) => ipcRenderer.on("message-from-main", callback)
});
