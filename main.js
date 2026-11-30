const { app, BrowserWindow, Tray, Menu, ipcMain, screen, session, systemPreferences, nativeImage, Notification, shell, powerMonitor } = require('electron');
const path = require('path');
const fs = require('fs');
const { OUTFITS, inSeason, levelInfo } = require('./outfits.js');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (process.platform === 'linux') app.commandLine.appendSwitch('enable-transparent-visuals');

if (!app.requestSingleInstanceLock()) { app.quit(); process.exit(0); }

// ---------------- saved data ----------------
const DATA_FILE = () => path.join(app.getPath('userData'), 'buddy-data.json');
const DEFAULT_SETTINGS = { sensitivity: 65, sound: true, alwaysOnTop: true, size: 0.26, mischief: true, stealIcons: true, outfit: 'hoodie', pos: null };
const DEFAULT_PROGRESS = { xp: 0, whips: 0, megas: 0, caught: 0, unlocked: ['hoodie'], seasonCounts: {} };
let settings = { ...DEFAULT_SETTINGS };
let progress = { ...DEFAULT_PROGRESS };
let buddyWin = null, wardrobeWin = null, tray = null, saveTimer = null;

function load() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA_FILE(), 'utf8'));
    settings = { ...DEFAULT_SETTINGS, ...(d.settings || {}) };
    progress = { ...DEFAULT_PROGRESS, ...(d.progress || {}) };
  } catch (e) { /* first run */ }
  if (!progress.unlocked.includes('hoodie')) progress.unlocked.unshift('hoodie');
  if (!progress.unlocked.includes(settings.outfit)) settings.outfit = 'hoodie';
  // v3.2: characters now default to desktop-icon size
  if (!settings.sizeV2) { settings.size = 0.26; settings.sizeV2 = true; }
}
function save(now) {
  clearTimeout(saveTimer);
  const write = () => { try { fs.writeFileSync(DATA_FILE(), JSON.stringify({ settings, progress }, null, 2)); } catch (e) { /* ignore */ } };
  if (now) write(); else saveTimer = setTimeout(write, 500);
}

// ---------------- the buddy strip ----------------
// A transparent, click-through strip along the bottom of the screen (just above the taskbar).
function stripBounds() {
  const wa = screen.getPrimaryDisplay().workArea;
  // tall enough for the characters, a lift when you pick them up, and readable speech bubbles
  const h = Math.round(Math.max(520 * settings.size, 230));
  return { x: wa.x, y: wa.y + wa.height - h, width: wa.width, height: h };
}
function pushSettings(extra = {}) { if (buddyWin) buddyWin.webContents.send('settings', { ...settings, ...extra }); }

function createBuddy() {
  buddyWin = new BrowserWindow({
    ...stripBounds(),
    transparent: true, frame: false, hasShadow: false, resizable: false, movable: false,
    skipTaskbar: true, focusable: false, alwaysOnTop: settings.alwaysOnTop,
    backgroundColor: '#00000000',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, backgroundThrottling: false }
  });
  buddyWin.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: false });
  if (settings.alwaysOnTop) buddyWin.setAlwaysOnTop(true, 'floating');
  if (process.platform !== 'linux') buddyWin.setIgnoreMouseEvents(true, { forward: true });
  buddyWin.loadFile(path.join(__dirname, 'index.html'));
  buddyWin.webContents.on('did-finish-load', () => pushSettings());
}
function refitStrip() {
  if (!buddyWin) return;
  buddyWin.setResizable(true);
  buddyWin.setBounds(stripBounds());
  buddyWin.setResizable(false);
}

// ---------------- progression ----------------
function outfitStatus() {
  const today = new Date();
  const lvl = levelInfo(progress.xp);
  return OUTFITS.map(o => ({
    ...o,
    unlocked: progress.unlocked.includes(o.id),
    inSeason: inSeason(o, today),
    count: progress.seasonCounts[o.id] || 0,
    levelOk: o.kind === 'level' ? lvl.level >= o.level : undefined
  }));
}
function fullState() {
  return { settings, progress, level: levelInfo(progress.xp), outfits: outfitStatus() };
}
function pushState() {
  if (wardrobeWin) wardrobeWin.webContents.send('state', fullState());
  if (tray) tray.setToolTip(`Clap Whip Buddy — Level ${levelInfo(progress.xp).level}`);
}

function addProgress(ev) {
  const before = levelInfo(progress.xp).level;
  const newly = [];
  if (ev.type === 'whip') {
    progress.whips++;
    progress.xp += ev.mega ? 4 : 1;
    if (ev.mega) progress.megas++;
    for (const o of OUTFITS) {
      if (o.kind !== 'season' || progress.unlocked.includes(o.id) || !inSeason(o)) continue;
      progress.seasonCounts[o.id] = (progress.seasonCounts[o.id] || 0) + 1;
      if (progress.seasonCounts[o.id] >= o.need) { progress.unlocked.push(o.id); newly.push(o); }
    }
  } else if (ev.type === 'caught') {
    progress.caught++;
    progress.xp += 5;
  }
  const after = levelInfo(progress.xp).level;
  for (const o of OUTFITS) {
    if (o.kind === 'level' && o.level <= after && !progress.unlocked.includes(o.id)) { progress.unlocked.push(o.id); newly.push(o); }
  }
  if (after > before || newly.length) {
    buddyWin && buddyWin.webContents.send('celebrate', { level: after > before ? after : null, unlocked: newly.map(o => o.name) });
    if (newly.length && Notification.isSupported()) {
      new Notification({ title: 'New outfit unlocked!', body: newly.map(o => o.name).join(', ') + ' — open the Wardrobe from the tray.' }).show();
    }
  }
  save(); pushState();
}

function equip(id) {
  if (!progress.unlocked.includes(id)) return;
  settings.outfit = id; save(); pushSettings(); pushState();
}

// ---------------- desktop icons (the bot only steals COPIES of their pictures) ----------------
function desktopDirs() {
  const dirs = [app.getPath('desktop')];
  if (process.platform === 'win32') dirs.push(path.join(process.env.PUBLIC || 'C:\\Users\\Public', 'Desktop'));
  return dirs;
}
async function listDesktop() {
  const items = [];
  for (const dir of desktopDirs()) {
    let entries = [];
    try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); } catch (e) { continue; }
    for (const ent of entries) {
      const n = ent.name;
      if (/^desktop\.ini$/i.test(n) || n.startsWith('.') || n.startsWith('~$')) continue;
      items.push(path.join(dir, n));
    }
  }
  return items;
}
ipcMain.handle('steal-icon', async (e, exclude = []) => {
  const items = (await listDesktop()).filter(p => !exclude.includes(p));
  if (!items.length) return null;
  const p = items[Math.floor(Math.random() * items.length)];
  try {
    const img = await app.getFileIcon(p, { size: 'large' });
    const name = path.basename(p).replace(/\.(lnk|url)$/i, '');
    return { path: p, name, icon: img.toDataURL() };
  } catch (err) { return null; }
});
ipcMain.on('open-path', (e, p) => {
  // only ever open things that are actually on the desktop
  if (typeof p !== 'string') return;
  const dir = path.dirname(path.resolve(p)).toLowerCase();
  if (desktopDirs().some(d => path.resolve(d).toLowerCase() === dir) && fs.existsSync(p)) shell.openPath(p);
});

// ---------------- pause when hidden / locked / asleep (saves CPU) ----------------
let userHidden = false, systemAway = false;
function updatePause() { if (buddyWin) buddyWin.webContents.send('pause', userHidden || systemAway); }

// ---------------- wardrobe window ----------------
function openWardrobe() {
  if (wardrobeWin) { wardrobeWin.show(); wardrobeWin.focus(); return; }
  wardrobeWin = new BrowserWindow({
    width: 900, height: 680, minWidth: 600, minHeight: 480, title: 'Wardrobe & Level',
    backgroundColor: '#1d1f2b', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icons', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true }
  });
  wardrobeWin.loadFile(path.join(__dirname, 'wardrobe.html'));
  wardrobeWin.on('closed', () => { wardrobeWin = null; });
}

// ---------------- tray ----------------
function buildMenu() {
  const radio = (label, key, value) => ({
    label, type: 'radio', checked: settings[key] === value,
    click: () => { settings[key] = value; save(); if (key === 'size') refitStrip(); pushSettings(); }
  });
  const toggle = (label, key, after) => ({
    label, type: 'checkbox', checked: !!settings[key],
    click: (i) => { settings[key] = i.checked; save(); pushSettings(); if (after) after(i.checked); }
  });
  const lvl = levelInfo(progress.xp);
  return Menu.buildFromTemplate([
    { label: `Clap Whip Buddy — Level ${lvl.level} (${lvl.into}/${lvl.need} XP)`, enabled: false },
    { type: 'separator' },
    { label: '👕 Wardrobe & Level…', click: openWardrobe },
    { label: 'Test whip', click: () => buddyWin.webContents.send('test-whip') },
    { label: 'Show / hide', click: () => {
        if (buddyWin.isVisible()) { buddyWin.hide(); userHidden = true; } else { buddyWin.showInactive(); userHidden = false; }
        updatePause();
      } },
    { label: 'Bring them back to the corner', click: () => buddyWin.webContents.send('reset-positions') },
    { label: 'Return stolen icons', click: () => buddyWin.webContents.send('return-icons') },
    { type: 'separator' },
    { label: 'Size', submenu: [radio('Desktop icon', 'size', 0.26), radio('Small', 'size', 0.4), radio('Medium', 'size', 0.6), radio('Big', 'size', 1), radio('Huge', 'size', 1.4)] },
    { label: 'Clap sensitivity', submenu: [radio('Low (only loud claps)', 'sensitivity', 35), radio('Medium', 'sensitivity', 65), radio('High (quiet claps)', 'sensitivity', 85)] },
    toggle('Bot mischief (running away)', 'mischief'),
    toggle('Bot steals desktop icons (copies only)', 'stealIcons'),
    toggle('Whip sound', 'sound'),
    toggle('Stay on top of windows', 'alwaysOnTop', (on) => buddyWin.setAlwaysOnTop(on, 'floating')),
    { label: 'Start when computer starts', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin,
      enabled: app.isPackaged, click: (i) => app.setLoginItemSettings({ openAtLogin: i.checked }) },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() }
  ]);
}
function createTray() {
  tray = new Tray(nativeImage.createFromPath(path.join(__dirname, 'icons', 'tray.png')));
  tray.setToolTip(`Clap Whip Buddy — Level ${levelInfo(progress.xp).level}`);
  tray.setContextMenu(buildMenu());
  tray.on('right-click', () => tray.setContextMenu(buildMenu()));
  tray.on('click', () => { tray.setContextMenu(buildMenu()); tray.popUpContextMenu(); });
  tray.on('double-click', openWardrobe);
}

// ---------------- messages from the pages ----------------
ipcMain.on('set-ignore-mouse', (e, ignore) => {
  if (!buddyWin || process.platform === 'linux') return;
  if (ignore) buddyWin.setIgnoreMouseEvents(true, { forward: true }); else buddyWin.setIgnoreMouseEvents(false);
});
ipcMain.on('positions', (e, pos) => { settings.pos = pos; save(); });
ipcMain.on('progress', (e, ev) => addProgress(ev));
ipcMain.handle('get-state', () => fullState());
ipcMain.on('equip', (e, id) => equip(id));

app.whenReady().then(async () => {
  load();
  // Installed version: start with Windows automatically (once — you can turn it off in the tray menu).
  if (app.isPackaged && !settings.autoStartSet) {
    app.setLoginItemSettings({ openAtLogin: true });
    settings.autoStartSet = true; save();
  }
  if (process.platform === 'darwin') {
    app.dock.hide();
    try { await systemPreferences.askForMediaAccess('microphone'); } catch (e) { /* ignore */ }
  }
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(permission === 'media'));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'media');
  setTimeout(() => {
    createBuddy(); createTray();
    screen.on('display-metrics-changed', refitStrip);
    screen.on('display-added', refitStrip);
    screen.on('display-removed', refitStrip);
    const away = (v) => () => { systemAway = v; updatePause(); };
    powerMonitor.on('lock-screen', away(true)); powerMonitor.on('unlock-screen', away(false));
    powerMonitor.on('suspend', away(true)); powerMonitor.on('resume', away(false));
  }, process.platform === 'linux' ? 400 : 0);
});

app.on('second-instance', () => openWardrobe());
app.on('before-quit', () => save(true));
app.on('window-all-closed', () => { /* keep running in the tray */ });
