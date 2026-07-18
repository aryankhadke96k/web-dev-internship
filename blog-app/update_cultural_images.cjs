const fs = require('fs');
const path = 'A:\\web-dev-internship\\demo-blog-app\\src\\data\\mockData.js';
let data = fs.readFileSync(path, 'utf8');

const updates = [
  { id: 34, newUrl: '/images/cultural_warli.jpg' },
  { id: 35, newUrl: '/images/cultural_dhol.jpg' },
  { id: 36, newUrl: '/images/cultural_theatre.jpg' },
  { id: 37, newUrl: '/images/cultural_koli.jpg' },
  { id: 38, newUrl: '/images/cultural_zunka.jpg' },
  { id: 39, newUrl: '/images/cultural_gudi.jpg' },
  { id: 40, newUrl: '/images/cultural_faral.jpg' },
  { id: 41, newUrl: '/images/cultural_chappal.jpg' },
  { id: 43, newUrl: '/images/cultural_ukhane.jpg' }
];

updates.forEach(update => {
  const regex = new RegExp(`({[\\s\\n]*id: ${update.id},[\\s\\S]*?)imageUrl: "[^"]+"`, 'g');
  data = data.replace(regex, `$1imageUrl: "${update.newUrl}"`);
});

fs.writeFileSync(path, data);
console.log('Successfully updated image paths in mockData.js');
