import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import db, { initDb } from './db'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Initialize SQLite Database
  initDb()

  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // --- IPC Handlers ---

  // Projects CRUD
  ipcMain.handle('get-projects', () => {
    return db.prepare('SELECT * FROM projects ORDER BY mis_score DESC').all()
  })

  ipcMain.handle('add-project', (_, project) => {
    const stmt = db.prepare(`
      INSERT INTO projects (name, description, url, source, tags, mis_score, search_volume, competition_difficulty, trend_coefficient)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    const result = stmt.run(
      project.name,
      project.description,
      project.url,
      project.source,
      project.tags,
      project.mis_score,
      project.search_volume,
      project.competition_difficulty,
      project.trend_coefficient
    )
    return result.lastInsertRowid
  })

  ipcMain.handle('delete-project', (_, id) => {
    return db.prepare('DELETE FROM projects WHERE id = ?').run(id)
  })

  // Scraper trigger
  ipcMain.handle('start-scan', async (_, source) => {
    console.log(`Starting scan for source: ${source}`)
    if (source === 'producthunt') {
      try {
        const { scrapeProductHunt } = await import('./scrapers/producthunt')
        return await scrapeProductHunt()
      } catch (error: any) {
        return { success: false, message: error.message }
      }
    } else if (source === 'github') {
      try {
        const { scrapeGitHubTrending } = await import('./scrapers/github')
        return await scrapeGitHubTrending()
      } catch (error: any) {
        return { success: false, message: error.message }
      }
    }
    return { success: false, message: 'Source not supported' }
  })

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
