// Copies the web game (root index.html + fonts) into www/ for Capacitor.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
for (const f of fs.readdirSync(path.join(root, 'fonts')))
  fs.copyFileSync(path.join(root, 'fonts', f), path.join(out, 'fonts', f));
console.log('www/ hazır');
