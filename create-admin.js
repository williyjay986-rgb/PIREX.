// Create an administrator directly in the SQLite database.
// Usage: npm run create-admin -- "Nom admin" admin@example.com
require('dotenv').config();
const crypto = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');
const Database = require('better-sqlite3');
const [nameRaw, emailRaw] = process.argv.slice(2);
const name = String(nameRaw || '').trim().slice(0, 50);
const email = String(emailRaw || '').trim().toLowerCase();
if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Usage: npm run create-admin -- "Nom admin" admin@example.com');
  process.exit(1);
}
const dbDir = path.join(__dirname, 'data');
fs.mkdirSync(dbDir, { recursive: true, mode: 0o700 });
const db = new Database(path.join(dbDir, 'pirex.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(fs.readFileSync(path.join(__dirname, 'scripts', 'schema.sql'), 'utf8'));
if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) {
  console.error('Cet e-mail possède déjà un compte.'); db.close(); process.exit(1);
}
const password = require('node:readline').createInterface({ input: process.stdin, output: process.stdout });
password.question('Choisis un mot de passe administrateur (12 caractères minimum) : ', value => {
  password.close();
  if (value.length < 12) { console.error('Mot de passe trop court.'); db.close(); process.exit(1); }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(value, salt, 64).toString('hex');
  db.prepare('INSERT INTO users (id,name,email,role,salt,hash,favorites_json,progress_json,history_json) VALUES (?,?,?,?,?,?,?,?,?)')
    .run(crypto.randomUUID(), name, email, 'admin', salt, hash, '[]', '{}', '[]');
  console.log('Compte administrateur créé dans SQLite.'); db.close();
});
