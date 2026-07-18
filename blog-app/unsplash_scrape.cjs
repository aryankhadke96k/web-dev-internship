const https = require('https');

function fetchUnsplash(query) {
  return new Promise((resolve) => {
    https.get(`https://unsplash.com/s/photos/${query}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const regex = /"photoId":"([a-zA-Z0-9-]+)"/g;
        const matches = [...data.matchAll(regex)];
        const uniqueIds = [...new Set(matches.map(m => m[1]))];
        resolve(uniqueIds.slice(0, 10));
      });
    });
  });
}

async function run() {
  const ids = await fetchUnsplash('indian-festival');
  console.log('Indian Festival:', ids);
  
  const ids2 = await fetchUnsplash('maharashtra');
  console.log('Maharashtra:', ids2);
}

run();
