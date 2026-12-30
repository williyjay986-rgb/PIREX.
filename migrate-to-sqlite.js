const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

const root = path.join(__dirname, '..');
const source = path.join(root, 'data', 'pirex.json');
const destination = path.join(root, 'data', 'pirex.sqlite');
if (!fs.existsSync(source)) {
  console.error('Fichier data/pirex.json introuvable. Lance d’abord le serveur V14 ou restaure tes données.');
  process.exit(1);
}
if (fs.existsSync(destination)) {
  console.error('data/pirex.sqlite existe déjà. Migration annulée pour éviter tout écrasement.');
  process.exit(1);
}
const data = JSON.parse(fs.readFileSync(source, 'utf8'));
const db = new Database(destination);
try {
  db.pragma('journal_mode = WAL');
  db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  const insertUser = db.prepare(`INSERT INTO users (id,name,email,role,salt,hash,favorites_json,progress_json,history_json) VALUES (@id,@name,@email,@role,@salt,@hash,@favorites,@progress,@history)`);
  const insertSession = db.prepare('INSERT INTO sessions (id,user_id,expires) VALUES (?,?,?)');
  const insertCatalog = db.prepare(`INSERT INTO catalog (id,title,type,year,description,poster,licensed,media_url,media_type,seasons_json,created_at,updated_at) VALUES (@id,@title,@type,@year,@description,@poster,@licensed,@mediaUrl,@mediaType,@seasons,@createdAt,@updatedAt)`);
  const insertAd = db.prepare(`INSERT INTO ads (id,title,body,placement,image_url,target_url,active,impressions,clicks,created_at) VALUES (@id,@title,@body,@placement,@imageUrl,@targetUrl,@active,@impressions,@clicks,@createdAt)`);
  const migrate = db.transaction(() => {
    for (const u of data.users || []) insertUser.run({ id:u.id,name:u.name,email:u.email,role:u.role,salt:u.salt,hash:u.hash,favorites:JSON.stringify(u.favorites||[]),progress:JSON.stringify(u.progress||{}),history:JSON.stringify(u.history||[]) });
    for (const [sid,s] of Object.entries(data.sessions || {})) if ((data.users||[]).some(u=>u.id===s.userId)) insertSession.run(sid,s.userId,s.expires);
    for (const c of data.catalog || []) insertCatalog.run({ id:c.id,title:c.title,type:c.type,year:c.year||null,description:c.description||'',poster:c.poster||'',licensed:c.licensed?1:0,mediaUrl:c.mediaUrl||null,mediaType:c.mediaType||null,seasons:JSON.stringify(c.seasons||[]),createdAt:c.createdAt||null,updatedAt:c.updatedAt||null });
    for (const a of data.ads || []) insertAd.run({ id:a.id,title:a.title,body:a.body,placement:a.placement,imageUrl:a.imageUrl||'',targetUrl:a.targetUrl||'',active:a.active?1:0,impressions:a.impressions||0,clicks:a.clicks||0,createdAt:a.createdAt||null });
  });
  migrate();
  db.pragma('wal_checkpoint(TRUNCATE)');
  console.log(`Migration terminée : ${(data.users||[]).length} comptes, ${(data.catalog||[]).length} contenus, ${(data.ads||[]).length} annonces.`);
  console.log('Le serveur V14 utilise encore pirex.json : ne supprime pas ce fichier. La connexion de l’application à SQLite sera faite dans une prochaine étape.');
} catch (error) {
  db.close();
  for (const suffix of ['', '-wal', '-shm']) { const file = destination + suffix; if (fs.existsSync(file)) fs.unlinkSync(file); }
  throw error;
} finally { if (db.open) db.close(); }
