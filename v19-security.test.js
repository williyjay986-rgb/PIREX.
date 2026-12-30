'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('les secrets et bases locales sont exclus du dépôt', () => {
  const ignore = read('.gitignore');
  assert.match(ignore, /(^|\n)\.env(\n|$)/);
  assert.match(ignore, /\*\.sqlite/);
  assert.match(ignore, /\/media\/\*/);
});

test('le serveur impose un secret de session et un cookie HttpOnly', () => {
  const server = read('server.js');
  assert.match(server, /SESSION_SECRET/);
  assert.match(server, /SECRET\.length\s*<\s*32/);
  assert.match(server, /httpOnly:\s*true/);
  assert.match(server, /sameSite:\s*'lax'/);
});

test('les protections de base contre les abus sont déclarées', () => {
  const server = read('server.js');
  assert.match(server, /express\.json\(\{\s*limit:/);
  assert.match(server, /rateLimit\(/);
  assert.match(server, /helmet\(/);
});

test('le guide V19 rappelle les limites avant publication', () => {
  const notes = read('V19_NOTES.md');
  assert.match(notes, /audit indépendant/);
  assert.match(notes, /Ne pas ouvrir le serveur à Internet/);
});
