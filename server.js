require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const multer = require('multer');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SECRET = process.env.SESSION_SECRET || '';
const DB_DIR = path.join(__dirname, 'data');
const LEGACY_FILE = path.join(DB_DIR, 'pirex.json');
const SQLITE_FILE = path.join(DB_DIR, 'pirex.sqlite');
const MEDIA_DIR = path.join(__dirname, 'media');
const Database = require('better-sqlite3');
fs.mkdirSync(MEDIA_DIR, { recursive: true });
if (SECRET.length < 32) {
  console.error('Configuration manquante: définis SESSION_SECRET (32 caractères minimum) dans .env.');
  process.exit(1);
}
fs.mkdirSync(DB_DIR, { recursive: true, mode: 0o700 });
const sql = new Database(SQLITE_FILE);
sql.pragma('journal_mode = WAL');
sql.pragma('foreign_keys = ON');
sql.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

// Migration initiale automatique et non destructive du JSON V15 vers SQLite.
const existingRows = sql.prepare('SELECT COUNT(*) AS n FROM users').get().n;
if (existingRows === 0 && fs.existsSync(LEGACY_FILE)) {
  const legacy = JSON.parse(fs.readFileSync(LEGACY_FILE, 'utf8'));
  const insertUser = sql.prepare('INSERT INTO users (id,name,email,role,salt,hash,favorites_json,progress_json,history_json) VALUES (?,?,?,?,?,?,?,?,?)');
  const insertSession = sql.prepare('INSERT INTO sessions (id,user_id,expires) VALUES (?,?,?)');
  const insertCatalog = sql.prepare('INSERT INTO catalog (id,title,type,year,description,poster,licensed,media_url,media_type,seasons_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
  const insertAd = sql.prepare('INSERT INTO ads (id,title,body,placement,image_url,target_url,active,impressions,clicks,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)');
  const migrate = sql.transaction(() => {
    for (const u of legacy.users || []) insertUser.run(u.id,u.name,u.email,u.role,u.salt,u.hash,JSON.stringify(u.favorites||[]),JSON.stringify(u.progress||{}),JSON.stringify(u.history||[]));
    for (const [sid,session] of Object.entries(legacy.sessions || {})) if ((legacy.users||[]).some(u=>u.id===session.userId)) insertSession.run(sid,session.userId,session.expires);
    for (const c of legacy.catalog || []) insertCatalog.run(c.id,c.title,c.type,c.year||null,c.description||'',c.poster||'',c.licensed?1:0,c.mediaUrl||null,c.mediaType||null,JSON.stringify(c.seasons||[]),c.createdAt||null,c.updatedAt||null);
    for (const a of legacy.ads || []) insertAd.run(a.id,a.title,a.body,a.placement,a.imageUrl||'',a.targetUrl||'',a.active?1:0,a.impressions||0,a.clicks||0,a.createdAt||null);
  });
  migrate();
  console.log('Migration V15 → SQLite terminée. Le fichier JSON d’origine est conservé en sauvegarde.');
}
const readDB = () => {
  const users = sql.prepare('SELECT * FROM users').all().map(u => ({ id:u.id,name:u.name,email:u.email,role:u.role,salt:u.salt,hash:u.hash,favorites:JSON.parse(u.favorites_json),progress:JSON.parse(u.progress_json),history:JSON.parse(u.history_json) }));
  const sessions = Object.fromEntries(sql.prepare('SELECT id,user_id,expires FROM sessions').all().map(s => [s.id,{userId:s.user_id,expires:s.expires}]));
  const catalog = sql.prepare('SELECT * FROM catalog').all().map(c => ({ id:c.id,title:c.title,type:c.type,year:c.year,description:c.description,poster:c.poster,licensed:!!c.licensed,mediaUrl:c.media_url,mediaType:c.media_type,seasons:JSON.parse(c.seasons_json),createdAt:c.created_at,updatedAt:c.updated_at }));
  const ads = sql.prepare('SELECT * FROM ads').all().map(a => ({ id:a.id,title:a.title,body:a.body,placement:a.placement,imageUrl:a.image_url,targetUrl:a.target_url,active:!!a.active,impressions:a.impressions,clicks:a.clicks,createdAt:a.created_at }));
  return { users, sessions, catalog, ads };
};
const writeDB = data => {
  const tx = sql.transaction(() => {
    sql.exec('DELETE FROM sessions; DELETE FROM ads; DELETE FROM catalog; DELETE FROM users;');
    const iu=sql.prepare('INSERT INTO users (id,name,email,role,salt,hash,favorites_json,progress_json,history_json) VALUES (?,?,?,?,?,?,?,?,?)');
    const is=sql.prepare('INSERT INTO sessions (id,user_id,expires) VALUES (?,?,?)');
    const ic=sql.prepare('INSERT INTO catalog (id,title,type,year,description,poster,licensed,media_url,media_type,seasons_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
    const ia=sql.prepare('INSERT INTO ads (id,title,body,placement,image_url,target_url,active,impressions,clicks,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)');
    for(const u of data.users||[]) iu.run(u.id,u.name,u.email,u.role,u.salt,u.hash,JSON.stringify(u.favorites||[]),JSON.stringify(u.progress||{}),JSON.stringify(u.history||[]));
    for(const [sid,v] of Object.entries(data.sessions||{})) if((data.users||[]).some(u=>u.id===v.userId)) is.run(sid,v.userId,v.expires);
    for(const c of data.catalog||[]) ic.run(c.id,c.title,c.type,c.year||null,c.description||'',c.poster||'',c.licensed?1:0,c.mediaUrl||null,c.mediaType||null,JSON.stringify(c.seasons||[]),c.createdAt||null,c.updatedAt||null);
    for(const a of data.ads||[]) ia.run(a.id,a.title,a.body,a.placement,a.imageUrl||'',a.targetUrl||'',a.active?1:0,a.impressions||0,a.clicks||0,a.createdAt||null);
  });
  tx();
};
const id = () => crypto.randomUUID();
const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) => ({ salt, hash: crypto.scryptSync(password, salt, 64).toString('hex') });
const safeUser = u => ({ id: u.id, name: u.name, email: u.email, role: u.role });
const sign = value => crypto.createHmac('sha256', SECRET).update(value).digest('hex');
const makeToken = sid => `${sid}.${sign(sid)}`;
function currentUser(req) {
  const token = req.headers.cookie?.split(';').map(x => x.trim()).find(x => x.startsWith('pirex_session='))?.slice('pirex_session='.length);
  if (!token) return null;
  const [sid, sig] = decodeURIComponent(token).split('.');
  if (!sid || !sig || sig.length !== 64 || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(sid)))) return null;
  const db = readDB(); const session = db.sessions[sid];
  if (!session || session.expires < Date.now()) return null;
  return db.users.find(u => u.id === session.userId) || null;
}
const requireAuth = (req, res, next) => { req.user = currentUser(req); if (!req.user) return res.status(401).json({ error: 'Connexion requise.' }); next(); };
const requireAdmin = (req, res, next) => { req.user = currentUser(req); if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Accès administrateur requis.' }); next(); };
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '30kb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false }));

app.post('/api/auth/register', (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 50);
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 254);
  const password = String(req.body.password || '');
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 10 || password.length > 200) return res.status(400).json({ error: 'Nom, e-mail valide et mot de passe de 10 caractères minimum requis.' });
  const db = readDB();
  if (db.users.some(u => u.email === email)) return res.status(409).json({ error: 'Cet e-mail possède déjà un compte.' });
  const cred = hashPassword(password); const user = { id: id(), name, email, role: 'user', ...cred, favorites: [], progress: {}, history: [] };
  db.users.push(user); const sid = id(); db.sessions[sid] = { userId: user.id, expires: Date.now() + 7 * 86400000 }; writeDB(db);
  res.cookie('pirex_session', makeToken(sid), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 86400000, path: '/' });
  res.status(201).json({ user: safeUser(user) });
});
app.post('/api/auth/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase(); const password = String(req.body.password || '');
  const db = readDB(); const user = db.users.find(u => u.email === email);
  const candidate = user ? hashPassword(password, user.salt).hash : '0'.repeat(128);
  if (!user || !crypto.timingSafeEqual(Buffer.from(candidate), Buffer.from(user.hash))) return res.status(401).json({ error: 'Identifiants incorrects.' });
  const sid = id(); db.sessions[sid] = { userId: user.id, expires: Date.now() + 7 * 86400000 }; writeDB(db);
  res.cookie('pirex_session', makeToken(sid), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 86400000, path: '/' });
  res.json({ user: safeUser(user) });
});
app.post('/api/auth/logout', (req, res) => {
  const token = req.headers.cookie?.split(';').map(x => x.trim()).find(x => x.startsWith('pirex_session='))?.slice('pirex_session='.length);
  if (token) { const sid = decodeURIComponent(token).split('.')[0]; const db = readDB(); delete db.sessions[sid]; writeDB(db); }
  res.clearCookie('pirex_session', { httpOnly: true, sameSite: 'lax', path: '/' }); res.json({ ok: true });
});
app.get('/api/me', requireAuth, (req, res) => res.json({ user: safeUser(req.user), favorites: req.user.favorites || [], progress: req.user.progress || {}, history: req.user.history || [] }));
app.patch('/api/me/profile', requireAuth, (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 50);
  if (name.length < 2) return res.status(400).json({ error: 'Le nom doit contenir au moins 2 caractères.' });
  const db = readDB(); const user = db.users.find(x => x.id === req.user.id); user.name = name; writeDB(db);
  res.json({ user: safeUser(user) });
});
app.post('/api/me/history', requireAuth, (req, res) => {
  const contentId = String(req.body.contentId || '').slice(0, 100);
  const title = String(req.body.title || '').trim().slice(0, 120);
  const seconds = Number(req.body.seconds || 0);
  if (!contentId || !title || !Number.isFinite(seconds) || seconds < 0 || seconds > 86400) return res.status(400).json({ error: 'Entrée d’historique invalide.' });
  const db = readDB(); const user = db.users.find(x => x.id === req.user.id); user.history ||= [];
  user.history = [{ contentId, title, seconds, updatedAt: new Date().toISOString() }, ...user.history.filter(x => x.contentId !== contentId)].slice(0, 50);
  writeDB(db); res.json({ history: user.history });
});
app.delete('/api/me/history', requireAuth, (req, res) => { const db = readDB(); const user = db.users.find(x => x.id === req.user.id); user.history = []; writeDB(db); res.json({ ok: true }); });
app.get('/api/catalog', (req, res) => {
  const q = String(req.query.q || '').trim().toLocaleLowerCase().slice(0, 100);
  const type = String(req.query.type || '').trim();
  const db = readDB();
  const catalog = db.catalog.filter(item => (!q || [item.title, item.description, item.type].some(v => String(v || '').toLocaleLowerCase().includes(q))) && (!type || item.type === type));
  res.json({ catalog, total: catalog.length });
});
app.post('/api/admin/catalog', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim().slice(0, 100);
  const type = String(req.body.type || 'film');
  const year = Number(req.body.year || new Date().getFullYear());
  const description = String(req.body.description || '').trim().slice(0, 1000);
  if (!title || !['film', 'series', 'anime', 'cartoon', 'tv'].includes(type) || !Number.isInteger(year) || year < 1900 || year > 2100) {
    return res.status(400).json({ error: 'Titre, catégorie ou année invalide.' });
  }
  const poster = String(req.body.poster || '').trim().slice(0, 500);
  if (poster && !/^https:\/\//i.test(poster)) return res.status(400).json({ error: 'L’affiche doit utiliser une adresse HTTPS.' });
  const item = { id: id(), title, type, year, description, poster, licensed: req.body.licensed === true, createdAt: new Date().toISOString() };
  const db = readDB(); db.catalog.push(item); writeDB(db); res.status(201).json({ item });
});
app.patch('/api/admin/catalog/:id', requireAdmin, (req, res) => {
  const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Contenu introuvable.' });
  const title = String(req.body.title || '').trim().slice(0, 100);
  const type = String(req.body.type || item.type);
  const year = Number(req.body.year || item.year);
  const description = String(req.body.description || '').trim().slice(0, 1000);
  const poster = String(req.body.poster || '').trim().slice(0, 500);
  if (!title || !['film', 'series', 'anime', 'cartoon', 'tv'].includes(type) || !Number.isInteger(year) || year < 1900 || year > 2100 || (poster && !/^https:\/\//i.test(poster))) return res.status(400).json({ error: 'Vérifie le titre, le type, l’année et l’adresse HTTPS de l’affiche.' });
  Object.assign(item, { title, type, year, description, poster, licensed: req.body.licensed === true, updatedAt: new Date().toISOString() });
  writeDB(db); res.json({ item });
});
app.delete('/api/admin/catalog/:id', requireAdmin, (req, res) => { const db = readDB(); db.catalog = db.catalog.filter(x => x.id !== req.params.id); writeDB(db); res.json({ ok: true }); });
// V11: saisons et épisodes stockés dans le catalogue serveur.
app.post('/api/admin/catalog/:id/seasons', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim().slice(0, 100);
  const number = Number(req.body.number);
  if (!title || !Number.isInteger(number) || number < 1 || number > 100) return res.status(400).json({ error: 'Indique un titre et un numéro de saison valide.' });
  const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Contenu introuvable.' });
  if (!['series', 'anime', 'cartoon'].includes(item.type)) return res.status(400).json({ error: 'Les saisons sont réservées aux séries, animes et dessins animés.' });
  item.seasons ||= [];
  if (item.seasons.some(s => s.number === number)) return res.status(409).json({ error: 'Ce numéro de saison existe déjà.' });
  const season = { id: id(), number, title, episodes: [] }; item.seasons.push(season); item.seasons.sort((a,b) => a.number-b.number); writeDB(db); res.status(201).json({ season });
});
app.post('/api/admin/catalog/:id/seasons/:seasonId/episodes', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim().slice(0, 120); const number = Number(req.body.number);
  const description = String(req.body.description || '').trim().slice(0, 500);
  if (!title || !Number.isInteger(number) || number < 1 || number > 10000) return res.status(400).json({ error: 'Indique un titre et un numéro d’épisode valide.' });
  const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id); const season = item?.seasons?.find(s => s.id === req.params.seasonId);
  if (!season) return res.status(404).json({ error: 'Saison introuvable.' });
  if (season.episodes.some(e => e.number === number)) return res.status(409).json({ error: 'Ce numéro d’épisode existe déjà dans cette saison.' });
  const episode = { id: id(), number, title, description }; season.episodes.push(episode); season.episodes.sort((a,b) => a.number-b.number); writeDB(db); res.status(201).json({ episode });
});
app.delete('/api/admin/catalog/:id/seasons/:seasonId', requireAdmin, (req, res) => {
  const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id); if (!item) return res.status(404).json({ error: 'Contenu introuvable.' });
  item.seasons = (item.seasons || []).filter(s => s.id !== req.params.seasonId); writeDB(db); res.json({ ok: true });
});

app.put('/api/me/favorites/:id', requireAuth, (req, res) => { const db = readDB(); const u = db.users.find(x => x.id === req.user.id); u.favorites ||= []; if (!u.favorites.includes(req.params.id)) u.favorites.push(req.params.id); writeDB(db); res.json({ favorites: u.favorites }); });
app.delete('/api/me/favorites/:id', requireAuth, (req, res) => { const db = readDB(); const u = db.users.find(x => x.id === req.user.id); u.favorites = (u.favorites || []).filter(x => x !== req.params.id); writeDB(db); res.json({ favorites: u.favorites }); });
app.put('/api/me/progress/:id', requireAuth, (req, res) => { const seconds = Number(req.body.seconds); if (!Number.isFinite(seconds) || seconds < 0 || seconds > 86400) return res.status(400).json({ error: 'Progression invalide.' }); const db = readDB(); const u = db.users.find(x => x.id === req.user.id); u.progress ||= {}; u.progress[req.params.id] = { seconds, updatedAt: new Date().toISOString() }; writeDB(db); res.json({ ok: true }); });

// V9: upload local de vidéos par un administrateur uniquement.
const allowedVideoTypes = new Map([
  ['video/mp4', '.mp4'],
  ['video/webm', '.webm'],
  ['video/ogg', '.ogv']
]);
const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, MEDIA_DIR),
    filename: (_req, file, cb) => cb(null, `${crypto.randomUUID()}${allowedVideoTypes.get(file.mimetype) || '.bin'}`)
  }),
  limits: { fileSize: 500 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => cb(null, allowedVideoTypes.has(file.mimetype))
});
app.post('/api/admin/media/:id', requireAdmin, (req, res) => {
  upload.single('video')(req, res, err => {
    if (err) return res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'Vidéo trop volumineuse : maximum 500 Mo.' : 'Fichier vidéo refusé. Formats acceptés : MP4, WebM ou OGG.' });
    if (!req.file) return res.status(400).json({ error: 'Choisis une vidéo MP4, WebM ou OGG.' });
    const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id);
    if (!item) { fs.unlinkSync(req.file.path); return res.status(404).json({ error: 'Contenu introuvable.' }); }
    if (item.mediaUrl) {
      const previous = path.basename(item.mediaUrl);
      if (previous && previous === item.mediaUrl.split('/').pop()) {
        const oldPath = path.join(MEDIA_DIR, previous);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }
    item.mediaUrl = `/media/${req.file.filename}`;
    item.mediaType = req.file.mimetype;
    item.updatedAt = new Date().toISOString();
    writeDB(db);
    res.status(201).json({ mediaUrl: item.mediaUrl, item });
  });
});
app.delete('/api/admin/media/:id', requireAdmin, (req, res) => {
  const db = readDB(); const item = db.catalog.find(x => x.id === req.params.id);
  if (!item || !item.mediaUrl) return res.status(404).json({ error: 'Aucune vidéo associée.' });
  const filename = path.basename(item.mediaUrl); const target = path.join(MEDIA_DIR, filename);
  if (fs.existsSync(target)) fs.unlinkSync(target);
  delete item.mediaUrl; delete item.mediaType; item.updatedAt = new Date().toISOString(); writeDB(db);
  res.json({ ok: true });
});
// V12: annonces publicitaires de démonstration et statistiques agrégées.
app.get('/api/ads', (req, res) => {
  const placement = String(req.query.placement || 'home');
  const db = readDB();
  const ads = (db.ads || []).filter(a => a.active && a.placement === placement).map(({ id, title, body, imageUrl, targetUrl, placement }) => ({ id, title, body, imageUrl, targetUrl, placement }));
  res.json({ ads });
});
app.post('/api/ads/:id/impression', (req, res) => {
  const db = readDB(); const ad = (db.ads || []).find(a => a.id === req.params.id && a.active);
  if (!ad) return res.status(404).json({ error: 'Annonce indisponible.' });
  ad.impressions = Math.min(1000000000, (ad.impressions || 0) + 1); writeDB(db); res.json({ ok: true });
});
app.post('/api/ads/:id/click', (req, res) => {
  const db = readDB(); const ad = (db.ads || []).find(a => a.id === req.params.id && a.active);
  if (!ad) return res.status(404).json({ error: 'Annonce indisponible.' });
  ad.clicks = Math.min(1000000000, (ad.clicks || 0) + 1); writeDB(db); res.json({ ok: true });
});
// V17: gestion des comptes et des rôles depuis l'administration.
app.get('/api/admin/users', requireAdmin, (_req, res) => {
  const users = sql.prepare('SELECT id, name, email, role FROM users ORDER BY name COLLATE NOCASE').all();
  res.json({ users });
});
app.patch('/api/admin/users/:id/role', requireAdmin, (req, res) => {
  const role = String(req.body.role || '');
  if (!['user', 'admin'].includes(role)) return res.status(400).json({ error: 'Rôle invalide.' });
  if (req.params.id === req.user.id && role !== 'admin') return res.status(400).json({ error: 'Tu ne peux pas retirer ton propre rôle administrateur.' });
  const target = sql.prepare('SELECT id, role FROM users WHERE id = ?').get(req.params.id);
  if (!target) return res.status(404).json({ error: 'Utilisateur introuvable.' });
  if (target.role === 'admin' && role === 'user') {
    const admins = sql.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").get().n;
    if (admins <= 1) return res.status(409).json({ error: 'Impossible de retirer le dernier administrateur.' });
  }
  sql.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, req.params.id);
  res.json({ ok: true, user: sql.prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(req.params.id) });
});

app.get('/api/admin/ads', requireAdmin, (req, res) => {
  const ads = readDB().ads || []; res.json({ ads });
});
app.post('/api/admin/ads', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim().slice(0, 80);
  const body = String(req.body.body || '').trim().slice(0, 240);
  const placement = String(req.body.placement || 'home');
  const imageUrl = String(req.body.imageUrl || '').trim().slice(0, 500);
  const targetUrl = String(req.body.targetUrl || '').trim().slice(0, 500);
  if (!title || !body || !['home', 'catalog', 'preplay'].includes(placement) || (imageUrl && !/^https:\/\//i.test(imageUrl)) || (targetUrl && !/^https:\/\//i.test(targetUrl))) return res.status(400).json({ error: 'Titre, texte, emplacement et liens HTTPS valides requis.' });
  const db = readDB(); db.ads ||= []; const ad = { id: id(), title, body, placement, imageUrl, targetUrl, active: true, impressions: 0, clicks: 0, createdAt: new Date().toISOString() }; db.ads.push(ad); writeDB(db); res.status(201).json({ ad });
});
app.patch('/api/admin/ads/:id', requireAdmin, (req, res) => {
  const db = readDB(); const ad = (db.ads || []).find(a => a.id === req.params.id); if (!ad) return res.status(404).json({ error: 'Annonce introuvable.' });
  if (typeof req.body.active === 'boolean') ad.active = req.body.active;
  writeDB(db); res.json({ ad });
});
app.delete('/api/admin/ads/:id', requireAdmin, (req, res) => { const db = readDB(); db.ads = (db.ads || []).filter(a => a.id !== req.params.id); writeDB(db); res.json({ ok: true }); });

// V18: paramètres publics contrôlés, notifications et signalements.
const DEFAULT_SETTINGS = { siteName: 'PIREX', tagline: 'Films, séries, anime et plus.', announcement: '', maintenance: 'false' };
function getSettings() {
  const rows = sql.prepare('SELECT key, value FROM site_settings').all();
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(rows.map(r => [r.key, r.value])) };
}
app.get('/api/settings', (_req, res) => {
  const settings = getSettings();
  res.json({ settings: { siteName: settings.siteName, tagline: settings.tagline, announcement: settings.announcement, maintenance: settings.maintenance === 'true' } });
});
app.get('/api/admin/settings', requireAdmin, (_req, res) => res.json({ settings: getSettings() }));
app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const allowed = ['siteName', 'tagline', 'announcement', 'maintenance'];
  const values = {
    siteName: String(req.body.siteName || '').trim().slice(0, 50),
    tagline: String(req.body.tagline || '').trim().slice(0, 120),
    announcement: String(req.body.announcement || '').trim().slice(0, 300),
    maintenance: req.body.maintenance === true ? 'true' : 'false'
  };
  if (!values.siteName || !values.tagline) return res.status(400).json({ error: 'Le nom du site et le slogan sont obligatoires.' });
  const save = sql.transaction(() => {
    for (const key of allowed) sql.prepare('INSERT INTO site_settings(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at').run(key, values[key], new Date().toISOString());
  });
  save(); res.json({ settings: getSettings() });
});
app.post('/api/admin/notifications', requireAdmin, (req, res) => {
  const title = String(req.body.title || '').trim().slice(0, 100);
  const body = String(req.body.body || '').trim().slice(0, 500);
  if (!title || !body) return res.status(400).json({ error: 'Un titre et un message sont requis.' });
  const users = sql.prepare('SELECT id FROM users WHERE role = ?').all('user');
  const now = new Date().toISOString();
  const insert = sql.prepare('INSERT INTO notifications(id,user_id,title,body,created_at) VALUES(?,?,?,?,?)');
  const send = sql.transaction(() => users.forEach(u => insert.run(id(), u.id, title, body, now)));
  send(); res.status(201).json({ sent: users.length });
});
app.get('/api/me/notifications', requireAuth, (req, res) => {
  const notifications = sql.prepare('SELECT id,title,body,read_at AS readAt,created_at AS createdAt FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 50').all(req.user.id);
  res.json({ notifications });
});
app.patch('/api/me/notifications/:id/read', requireAuth, (req, res) => {
  const result = sql.prepare('UPDATE notifications SET read_at=? WHERE id=? AND user_id=?').run(new Date().toISOString(), req.params.id, req.user.id);
  if (!result.changes) return res.status(404).json({ error: 'Notification introuvable.' });
  res.json({ ok: true });
});
app.post('/api/reports', requireAuth, (req, res) => {
  const contentId = String(req.body.contentId || '').slice(0, 100);
  const reason = String(req.body.reason || '').trim();
  const details = String(req.body.details || '').trim().slice(0, 500);
  if (!contentId || !['broken_video','wrong_info','rights_concern','inappropriate','other'].includes(reason)) return res.status(400).json({ error: 'Choisis un contenu et un motif valide.' });
  if (!sql.prepare('SELECT id FROM catalog WHERE id=?').get(contentId)) return res.status(404).json({ error: 'Contenu introuvable.' });
  const reportId = id(), now = new Date().toISOString();
  sql.prepare('INSERT INTO content_reports(id,user_id,content_id,reason,details,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').run(reportId, req.user.id, contentId, reason, details, now, now);
  res.status(201).json({ id: reportId, status: 'open' });
});
app.get('/api/admin/reports', requireAdmin, (_req, res) => {
  const reports = sql.prepare(`SELECT r.id,r.content_id AS contentId,c.title AS contentTitle,r.reason,r.details,r.status,r.created_at AS createdAt,u.name AS reporterName,u.email AS reporterEmail FROM content_reports r JOIN users u ON u.id=r.user_id LEFT JOIN catalog c ON c.id=r.content_id ORDER BY r.created_at DESC LIMIT 200`).all();
  res.json({ reports });
});
app.patch('/api/admin/reports/:id', requireAdmin, (req, res) => {
  const status = String(req.body.status || '');
  if (!['open','reviewing','resolved','rejected'].includes(status)) return res.status(400).json({ error: 'Statut invalide.' });
  const result = sql.prepare('UPDATE content_reports SET status=?,updated_at=? WHERE id=?').run(status, new Date().toISOString(), req.params.id);
  if (!result.changes) return res.status(404).json({ error: 'Signalement introuvable.' });
  res.json({ ok: true });
});

app.use('/media', express.static(MEDIA_DIR, { dotfiles: 'deny', fallthrough: false, setHeaders: res => { res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Cache-Control', 'private, max-age=3600'); } }));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.use(express.static(path.join(__dirname, 'public'), { dotfiles: 'deny' }));
app.get('/styles.css', (req, res) => res.sendFile(path.join(__dirname, 'styles.css')));
app.get('/app.js', (req, res) => res.sendFile(path.join(__dirname, 'app.js')));
app.listen(PORT, () => console.log(`PIREX V18 prêt sur http://localhost:${PORT}`));
