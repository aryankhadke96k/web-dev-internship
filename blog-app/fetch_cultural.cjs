const google = require('googlethis');
const fs = require('fs');
const https = require('https');
const path = require('path');

const queries = [
  { name: 'cultural_warli', q: 'warli painting hd' },
  { name: 'cultural_dhol', q: 'dhol tasha pathak hd' },
  { name: 'cultural_theatre', q: 'marathi natak stage play' },
  { name: 'cultural_koli', q: 'koli dance maharashtra' },
  { name: 'cultural_zunka', q: 'zunka bhakar thali' },
  { name: 'cultural_gudi', q: 'gudi padwa festival hd' },
  { name: 'cultural_faral', q: 'diwali faral maharashtra' },
  { name: 'cultural_chappal', q: 'kolhapuri chappal authentic' },
  { name: 'cultural_mangalagaur', q: 'mangalagaur khel' },
  { name: 'cultural_ukhane', q: 'marathi wedding ukhane' }
];

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
      }
    }).on('error', reject);
  });
};

async function fetchImages() {
  const imagesDir = path.join(__dirname, 'public', 'images');
  if (!fs.existsSync(imagesDir)){
      fs.mkdirSync(imagesDir, { recursive: true });
  }

  for (const item of queries) {
    try {
      console.log(`Searching for: ${item.q}`);
      const images = await google.image(item.q, { safe: false });
      
      let downloaded = false;
      for (let i = 0; i < Math.min(images.length, 5); i++) {
        const imgUrl = images[i].url;
        // Skip Wikipedia or unhandled extensions to avoid issues
        if (imgUrl.includes('wikipedia') || imgUrl.endsWith('.svg') || imgUrl.endsWith('.gif')) continue;
        
        try {
          const filepath = path.join(imagesDir, `${item.name}.jpg`);
          await downloadImage(imgUrl, filepath);
          console.log(`Successfully downloaded: ${item.name}.jpg`);
          downloaded = true;
          break; // Stop after first successful download
        } catch (e) {
          console.log(`Failed to download ${imgUrl}: ${e.message}`);
        }
      }
      
      if (!downloaded) {
        console.log(`Failed to find a suitable image for ${item.q}`);
      }
    } catch (e) {
      console.error(`Error searching ${item.q}:`, e);
    }
  }
}

fetchImages();
