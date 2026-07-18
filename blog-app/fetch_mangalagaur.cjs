const google = require('googlethis');
const fs = require('fs');
const https = require('https');
const path = require('path');

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Status: ${res.statusCode}`));
      }
    }).on('error', reject);
  });
};

async function fetchMangalagaur() {
  const imagesDir = path.join(__dirname, 'public', 'images');
  try {
    const images = await google.image('mangalagaur festival maharashtra', { safe: false });
    for (let i = 0; i < 5; i++) {
      const imgUrl = images[i].url;
      if (imgUrl.includes('wikipedia')) continue;
      try {
        const filepath = path.join(imagesDir, 'cultural_mangalagaur.jpg');
        await downloadImage(imgUrl, filepath);
        console.log('Downloaded mangalagaur');
        
        // Update mockData.js
        const mockPath = path.join(__dirname, 'src', 'data', 'mockData.js');
        let data = fs.readFileSync(mockPath, 'utf8');
        data = data.replace(/({[\s\n]*id: 42,[\s\S]*?)imageUrl: "[^"]+"/, `$1imageUrl: "/images/cultural_mangalagaur.jpg"`);
        fs.writeFileSync(mockPath, data);
        console.log('Updated mockData');
        return;
      } catch (e) {}
    }
  } catch (e) {
    console.error(e);
  }
}
fetchMangalagaur();
