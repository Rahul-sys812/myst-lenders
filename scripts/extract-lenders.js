const fs = require('fs');

const fileContent = fs.readFileSync('./app/data/lenders.ts', 'utf8');

// Regex match all lenders with id, name, applyUrl
const lenderRegex = /id:\s*"([^"]+)",[\s\S]*?name:\s*"([^"]+)",[\s\S]*?applyUrl:\s*"([^"]+)"/g;

let match;
const lenders = [];

while ((match = lenderRegex.exec(fileContent)) !== null) {
  const [_, id, name, applyUrl] = match;
  try {
    const url = new URL(applyUrl);
    lenders.push({ id, name, hostname: url.hostname.replace('www.', '') });
  } catch (e) {
    console.error('Invalid URL:', applyUrl);
  }
}

console.log(`Found ${lenders.length} lenders`);
fs.writeFileSync('./scripts/lenders-list.json', JSON.stringify(lenders, null, 2));
