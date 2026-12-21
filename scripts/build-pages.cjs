const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const destination = path.join(root, 'docs');
fs.mkdirSync(destination, { recursive: true });
fs.copyFileSync(path.join(root, 'outputs', 'Anh-sang-PDF.html'), path.join(destination, 'index.html'));
fs.writeFileSync(path.join(destination, '.nojekyll'), '');
console.log('GitHub Pages files ready in docs/');
