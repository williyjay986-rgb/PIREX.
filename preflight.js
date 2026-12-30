#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const checks = [];
const root = path.resolve(__dirname, '..');
function check(label, ok, detail) { checks.push({ label, ok: Boolean(ok), detail }); }
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const required = ['server.js', 'public/index.html', 'public/account.html', 'public/admin.html', 'public/watch.html', '.env.example'];
for (const file of required) check(`Fichier requis : ${file}`, fs.existsSync(path.join(root, file)), 'Présence du fichier');
const major = Number(process.versions.node.split('.')[0]);
check('Version Node.js >= 20', major >= 20, `Version détectée : ${process.versions.node}`);
check('Dépendances déclarées', Boolean(pkg.dependencies?.express && pkg.dependencies?.helmet && pkg.dependencies?.multer && pkg.dependencies?.['better-sqlite3']), 'Express, Helmet et Multer');
const envPath = path.join(root, '.env');
if (!fs.existsSync(envPath)) {
  check('Configuration .env', false, 'Copie .env.example vers .env puis configure les secrets.');
} else {
  const env = fs.readFileSync(envPath, 'utf8');
  const secret = env.match(/^SESSION_SECRET=(.*)$/m)?.[1]?.trim() || '';
  check('SESSION_SECRET fort', secret.length >= 32 && !/replace|change-me|example/i.test(secret), 'Au moins 32 caractères aléatoires, sans valeur d’exemple.');
}
check('Schéma SQLite', fs.existsSync(path.join(root, 'scripts/schema.sql')), 'Le dossier data doit exister et être sauvegardé.');
check('Dossier média', fs.existsSync(path.join(root, 'media')), 'Le dossier media doit exister et disposer d’un espace suffisant.');
const gitignore = fs.existsSync(path.join(root, '.gitignore')) ? fs.readFileSync(path.join(root, '.gitignore'), 'utf8') : '';
check('Secrets exclus du dépôt', /(^|\n)\.env(\n|$)/.test(gitignore), '.env doit rester ignoré par Git.');
check('Base SQLite exclue du dépôt', /\*\.sqlite/.test(gitignore), 'Les fichiers de base de données ne doivent pas être publiés dans Git.');
const serverSource = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
check('Cookie de session HttpOnly', /httpOnly:\s*true/.test(serverSource), 'Le navigateur ne doit pas pouvoir lire le cookie de session en JavaScript.');
check('Protection contre les requêtes trop volumineuses', /express\.json\(\{\s*limit:/.test(serverSource), 'Le corps JSON doit avoir une limite de taille.');
check('Limitation des tentatives d’authentification', /app\.use\(\'\/api\/auth\',\s*rateLimit/.test(serverSource), 'Les routes d’authentification doivent être limitées.');
console.log('\nPIREX V19 — vérification pré-lancement\n');
for (const item of checks) console.log(`${item.ok ? 'OK' : 'À CORRIGER'}  ${item.label}\n     ${item.detail}`);
const failed = checks.filter(x => !x.ok).length;
console.log(`\nRésultat : ${checks.length - failed}/${checks.length} contrôles réussis.`);
console.log('Ce contrôle automatisé ne remplace PAS un audit de sécurité, un test de charge ni une validation juridique.');
process.exitCode = failed ? 1 : 0;
