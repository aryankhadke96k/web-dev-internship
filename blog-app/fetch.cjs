const fs = require('fs');
const titles = ['Shivaji', 'Raigad_Fort', 'Misal', 'Lavani', 'Pratapgad', 'Ajanta_Caves', 'Pandharpur_Wari', 'Vada_pav', 'Ganesh_Chaturthi', 'Paithani'].join('|');
fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${titles}&prop=pageimages&format=json&pithumbsize=800`)
  .then(r => r.json())
  .then(d => {
    Object.values(d.query.pages).forEach(p => {
      console.log(p.title + ': ' + (p.thumbnail ? p.thumbnail.source : 'NO IMAGE'));
    });
  });
