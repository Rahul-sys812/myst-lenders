const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');

const logosDir = path.join(__dirname, '../public/logos');
if (!fs.existsSync(logosDir)) {
  fs.mkdirSync(logosDir, { recursive: true });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith('https') ? https : http;
    
    const req = client.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
      }
    }, (res) => {
      // Handle redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const parsed = new URL(url);
          redirectUrl = `${parsed.protocol}//${parsed.host}${redirectUrl}`;
        }
        download(redirectUrl, dest).then(resolve).catch(reject);
        return;
      }

      if (res.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }

      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          const stats = fs.statSync(dest);
          if (stats.size < 200) {
            fs.unlink(dest, () => {});
            reject(new Error(`File too small: ${stats.size} bytes`));
          } else {
            resolve(stats.size);
          }
        });
      });
    });

    req.on('error', (err) => {
      file.close();
      fs.unlink(dest, () => {});
      reject(err);
    });

    req.setTimeout(12000, () => {
      req.abort();
      file.close();
      fs.unlink(dest, () => {});
      reject(new Error('Timeout'));
    });
  });
}

// Curated Wikimedia & official vector SVGs for major banks
const officialVectors = {
  "hdfc": "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
  "icici": "https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg",
  "bajaj": "https://upload.wikimedia.org/wikipedia/commons/6/69/Bajaj_Finserv_Logo.svg",
  "kotak": "https://upload.wikimedia.org/wikipedia/en/3/39/Kotak_Mahindra_Group_logo.svg",
  "axis": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Axis_Bank_logo.svg",
  "tata": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
  "idfc": "https://upload.wikimedia.org/wikipedia/commons/2/2a/IDFC_First_Bank_logo.svg",
  "indusind": "https://upload.wikimedia.org/wikipedia/en/5/58/IndusInd_Bank_Logo.svg",
  "sbi": "https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg",
  "bob": "https://upload.wikimedia.org/wikipedia/commons/0/06/Bank_of_Baroda_Logo.svg",
  "pnb": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Punjab_National_Bank_Logo.svg",
  "muthoot": "https://upload.wikimedia.org/wikipedia/commons/9/91/Muthoot_Finance_Logo.svg",
  "hero": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Hero_MotoCorp_Logo.svg",
  "lt": "https://upload.wikimedia.org/wikipedia/commons/e/e5/L%26T.svg",
  "iifl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/IIFL_Holdings_logo.svg",
  "federal": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Federal_Bank_Logo.svg",
  "yesbank": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Yes_Bank_Logo.svg",
  "rbl": "https://upload.wikimedia.org/wikipedia/en/7/7b/RBL_Bank_Logo.svg",
  "bandhan": "https://upload.wikimedia.org/wikipedia/commons/2/25/Bandhan_Bank_Logo.svg",
  "mahindra": "https://upload.wikimedia.org/wikipedia/commons/4/44/Mahindra_%26_Mahindra_Logo.svg",
  "kreditbee": "https://kreditbee.in/images/kreditbee-logo.png",
  "moneyview": "https://moneyview.in/images/logo.png",
  "navi": "https://navi.com/images/navi-logo.png",
  "fibe": "https://www.fibe.in/images/fibe-logo.png"
};

// All lenders from lenders.ts
const lendersList = require('./lenders-list.json');

async function run() {
  console.log(`Starting logo fetch for ${lendersList.length} lenders...`);

  for (const lender of lendersList) {
    const key = lender.id.replace('-bank', '').replace('-finance', '').replace('-capital', '').replace('-fincorp', '').replace('-first', '').replace('-loans', '').replace('-', '');
    
    // Check if we have an official vector SVG
    let downloaded = false;
    for (const [vecKey, vecUrl] of Object.entries(officialVectors)) {
      if (lender.id.includes(vecKey) || key === vecKey) {
        const ext = vecUrl.endsWith('.svg') ? 'svg' : 'png';
        const targetPath = path.join(logosDir, `${lender.id}.${ext}`);
        const aliasPath = path.join(logosDir, `${vecKey}.${ext}`);
        try {
          const sz = await download(vecUrl, targetPath);
          console.log(`[VECTOR] ${lender.name} -> ${targetPath} (${sz} bytes)`);
          fs.copyFileSync(targetPath, aliasPath);
          downloaded = true;
          break;
        } catch (e) {
          console.warn(`[VECTOR FAIL] ${lender.name} from ${vecUrl}: ${e.message}`);
        }
      }
    }

    if (!downloaded) {
      // Use Google Favicon V2 128px high-res
      const googleFaviconUrl = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${lender.hostname}&size=128`;
      const targetPath = path.join(logosDir, `${lender.id}.png`);
      try {
        const sz = await download(googleFaviconUrl, targetPath);
        console.log(`[GOOGLE] ${lender.name} -> ${targetPath} (${sz} bytes)`);
      } catch (e) {
        console.warn(`[GOOGLE FAIL] ${lender.name}: ${e.message}`);
      }
    }
  }

  console.log('Finished fetching logos!');
}

run();
