const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
test('les pages principales du site existent', () => {
  for (const file of ['public/index.html', 'public/account.html', 'public/admin.html', 'public/details.html', 'public/watch.html']) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} manquant`);
  }
});
test('le serveur et le manifeste PWA existent', () => {
  assert.ok(fs.existsSync(path.join(root, 'server.js')));
  assert.ok(fs.existsSync(path.join(root, 'public/app.webmanifest')));
});
test('les dépendances critiques sont déclarées', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  for (const dep of ['express', 'helmet', 'express-rate-limit', 'multer', 'better-sqlite3']) assert.ok(pkg.dependencies[dep]);
});

test('le schéma SQLite et le script serveur sont présents', () => {
  assert.ok(fs.existsSync(path.join(root, 'scripts/schema.sql')));
  const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  assert.match(server, /new Database\(SQLITE_FILE\)/);
  assert.match(server, /Migration V15/);
});
