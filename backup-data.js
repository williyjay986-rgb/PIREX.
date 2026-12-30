const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data');
const mediaDir = path.join(root, 'media');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const out = path.join(dataDir, `backup-${stamp}`);
fs.mkdirSync(out, { recursive: true });
for (const name of ['pirex.json', 'pirex.sqlite']) {
  const src = path.join(dataDir, name);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, name));
}
if (fs.existsSync(mediaDir)) {
  const target = path.join(out, 'media'); fs.mkdirSync(target, { recursive: true });
  for (const name of fs.readdirSync(mediaDir)) {
    const src = path.join(mediaDir, name); if (fs.statSync(src).isFile()) fs.copyFileSync(src, path.join(target, name));
  }
}
console.log(`Sauvegarde créée dans data/${path.basename(out)}. Copie-la aussi sur un autre support sécurisé.`);
