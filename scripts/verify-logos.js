const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('./app/data/lenders.ts', 'utf8');
const logosDir = path.join(__dirname, '../public/logos');

const regex = /id:\s*"([^"]+)",[\s\S]*?name:\s*"([^"]+)",[\s\S]*?logo:\s*"([^"]+)"/g;

let match;
const missing = [];
const found = [];

while ((match = regex.exec(content)) !== null) {
  const [_, id, name, logo] = match;
  const filename = path.basename(logo);
  const target = path.join(logosDir, filename);

  // Check if file exists as-is
  if (fs.existsSync(target)) {
    found.push({ id, name, logo, file: filename });
  } else {
    // Check if {id}.png or {id}.svg exists
    const idPng = path.join(logosDir, `${id}.png`);
    const idSvg = path.join(logosDir, `${id}.svg`);
    if (fs.existsSync(idPng)) {
      fs.copyFileSync(idPng, target);
      found.push({ id, name, logo, file: filename, copiedFrom: `${id}.png` });
    } else if (fs.existsSync(idSvg)) {
      // copy or change to svg
      fs.copyFileSync(idSvg, target);
      found.push({ id, name, logo, file: filename, copiedFrom: `${id}.svg` });
    } else {
      missing.push({ id, name, logo, filename });
    }
  }
}

console.log(`Found: ${found.length}, Missing: ${missing.length}`);
if (missing.length > 0) {
  console.log('Missing files:', missing);
}
