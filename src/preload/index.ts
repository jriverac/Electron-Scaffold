import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('api', {
  // Expose safe APIs to the renderer here
})
