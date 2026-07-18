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

const queries = [
  { id: 30, q: 'dajipur wildlife sanctuary bison', name: 'dajipur' },
  { id: 31, q: 'kalsubai peak trek', name: 'kalsubai' },
  { id: 27, q: 'grishneshwar jyotirlinga temple ellora', name: 'grishneshwar' },
  { id: 28, q: 'aundha nagnath temple', name: 'aundha' },
  { id: 22, q: 'ellora caves kailasa temple', name: 'ellora' }
];

async function fixDuplicates() {
  const imagesDir = path.join(__dirname, 'public', 'images');
  const mockPath = path.join(__dirname, 'src', 'data', 'mockData.js');
  
  // 1. Download unique images
  for (const item of queries) {
    try {
      console.log(`Searching for: ${item.q}`);
      const images = await google.image(item.q, { safe: false });
      for (let i = 0; i < 5; i++) {
        const imgUrl = images[i].url;
        if (imgUrl.includes('wikipedia') || imgUrl.endsWith('.svg') || imgUrl.endsWith('.gif')) continue;
        try {
          const filepath = path.join(imagesDir, `fix_${item.name}.jpg`);
          await downloadImage(imgUrl, filepath);
          console.log(`Downloaded ${item.name}`);
          
          let data = fs.readFileSync(mockPath, 'utf8');
          const regex = new RegExp(`({\\s*id: ${item.id},[\\s\\S]*?)imageUrl: "[^"]+"`);
          data = data.replace(regex, `$1imageUrl: "/images/fix_${item.name}.jpg"`);
          fs.writeFileSync(mockPath, data);
          break;
        } catch (e) {}
      }
    } catch (e) {
      console.error(e);
    }
  }

  // 2. Shuffle posts from index 2 onwards
  let data = fs.readFileSync(mockPath, 'utf8');
  
  // Extract mockPosts array text
  const match = data.match(/export const mockPosts = (\[[\s\S]+?\]);/);
  if (match) {
    let postsArray;
    // Safely evaluate the array using Function constructor since JSON.parse won't work on JS objects without quotes
    try {
        postsArray = new Function(`return ${match[1]}`)();
        
        // Split array: keep first 2, shuffle rest
        const firstTwo = postsArray.slice(0, 2);
        let rest = postsArray.slice(2);
        
        // Fisher-Yates shuffle
        for (let i = rest.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [rest[i], rest[j]] = [rest[j], rest[i]];
        }
        
        const finalArray = [...firstTwo, ...rest];
        
        // Re-stringify the array nicely
        const stringified = "[\n" + finalArray.map(post => {
            return `  {\n    id: ${post.id},\n    userId: ${post.userId},\n    title: "${post.title}",\n    body: "${post.body.replace(/"/g, '\\"')}",\n    imageUrl: "${post.imageUrl}"\n  }`;
        }).join(',\n') + "\n]";
        
        data = data.replace(match[1], stringified);
        fs.writeFileSync(mockPath, data);
        console.log('Successfully shuffled posts (keeping first 2 intact)');
    } catch (e) {
        console.error("Failed to parse and shuffle:", e);
    }
  }
}

fixDuplicates();
