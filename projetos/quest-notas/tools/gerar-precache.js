#!/usr/bin/env node
// Gera precache.json: shell explícito + fx/fundos/criaturas (glob em tempo de build).
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const shell = ['./', 'index.html', 'style.css', 'remoto.js', 'logic.js', 'anim.js', 'sfx.js', 'store.js', 'game.js',
  'ui-tasks.js', 'ui-shelf.js', 'ui-pet.js', 'ui-dex.js', 'ui-teste.js', 'ui-tasks.css', 'ui-shelf.css', 'ui-pet.css', 'ui-dex.css', 'main.js', 'manifest.webmanifest', 'assets/manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const dirs = ['assets/fx', 'assets/backgrounds', 'assets/creatures']; // creatures inclui o ovo
const lista = [...shell];
for (const d of dirs) {
  fs.readdirSync(path.join(raiz, d)).sort().forEach(f => { if (/\.(png|json)$/.test(f)) lista.push(d + '/' + f); });
}
fs.writeFileSync(path.join(raiz, 'precache.json'), JSON.stringify(lista, null, 1) + '\n');
console.log('precache.json:', lista.length, 'arquivos');
