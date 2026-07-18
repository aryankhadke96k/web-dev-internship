const { image_search } = require('duckduckgo-images-api');
const fs = require('fs');
const https = require('https');
const path = require('path');

const queries = [
  'shivaji maharaj rajyabhishek festival instagram',
  'tuljabhavani navratri festival',
  'ganesh chaturthi mumbai hd',
  'pandharpur wari hd',
  'raigad fort shivrajyabhishek',
  'lavani dance maharashtra hd',
  'misal pav kolhapur instagram',
  'vada pav mumbai instagram'
];

async function downloadImages() {
  const imgDir = path.join(__dirname, 'public', 'images');
  if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
  }

  const results = {};

  for (const q of queries) {
    try {
      const searchResults = await image_search({ query: q, moderate: true, iterations: 1 });
      if (searchResults && searchResults.length > 0) {
        const url = searchResults[0].image;
        const filename = q.split(' ')[0] + '.jpg';
        results[q.split(' ')[0]] = '/images/' + filename;
        
        // Download image
        await new Promise((resolve) => {
          https.get(url, (res) => {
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
  
  console.log(JSON.stringify(results, null, 2));
}

downloadImages();
