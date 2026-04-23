"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("api", {
  // Expose safe APIs to the renderer here
});
