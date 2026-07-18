const https = require('https');

https.get('https://www.reddit.com/r/Maharashtra/search.json?q=festival&restrict_sr=1&t=all&limit=50', {
  headers: { 'User-Agent': 'Mozilla/5.0' }
}, (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const posts = json.data.children;
      posts.forEach(p => {
        const url = p.data.url;
        if (url && (url.endsWith('.jpg') || url.endsWith('.png'))) {
          console.log(p.data.title + '::::' + url);
        }
      });
    } catch(e) {
      console.log('Error parsing JSON:', e);
    }
  });
});
