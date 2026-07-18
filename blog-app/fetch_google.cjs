const google = require('googlethis');
const fs = require('fs');
const https = require('https');
const path = require('path');

const queries = [
  'shivaji maharaj 4k wallpaper',
  'tuljabhavani temple tuljapur hd',
  'dharashiv caves hd',
  'naldurg fort hd',
  'jejuri khandoba hd',
  'ajanta caves 4k',
  'paithani saree hd',
  'yedshi ramling ghat hd',
  'ganesh chaturthi festival hd',
  'pandharpur wari hd',
  'raigad fort hd',
  'misal pav hd',
  'vada pav hd',
  'lavani dance hd'
];

async function downloadImages() {
  const imgDir = path.join(__dirname, 'public', 'images');
  if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
  }

  const results = {};

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    try {
      const images = await google.image(q, { safe: false });
      if (images && images.length > 0) {
        const url = images[0].url;
        const filename = `img_${i}.jpg`;
        results[q] = `/images/${filename}`;
        
        await new Promise((resolve) => {
          https.get(url, (res) => {
            if (res.statusCode !== 200) { resolve(); return; }
            const file = fs.createWriteStream(path.join(imgDir, filename));
            res.pipe(file);
            file.on('finish', () => {
              file.close();
              resolve();
            });
          }).on('error', () => resolve());
        });
        console.log(`Downloaded ${filename} for ${q}`);
      }
    } catch (e) {
      console.log(`Failed for ${q}: ${e.message}`);
    }
  }
  
  fs.writeFileSync('image_results.json', JSON.stringify(results, null, 2));
}

downloadImages();
