const fs = require('fs');
const path = 'A:\\web-dev-internship\\demo-blog-app\\src\\index.css';
let css = fs.readFileSync(path, 'utf8');

const newCSS = `

.blog-layout {
  max-width: 1200px;
  margin: 0 auto;
}

/* Featured Post Layout */
.featured-post-card {
  display: flex;
  flex-direction: column;
  margin-bottom: 40px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: var(--glass-bg);
  text-decoration: none;
}

@media (min-width: 768px) {
  .featured-post-card {
    flex-direction: row;
    height: 400px;
  }
}

.featured-post-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.4);
}

.featured-image-wrapper {
  width: 100%;
  height: 300px;
  overflow: hidden;
  position: relative;
}

@media (min-width: 768px) {
  .featured-image-wrapper {
    width: 60%;
    height: 100%;
  }
}

.featured-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.5s ease;
}

.featured-post-card:hover .featured-image {
  transform: scale(1.05);
}

.featured-content {
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (min-width: 768px) {
  .featured-content {
    width: 40%;
    padding: 40px;
  }
}

.featured-badge {
  display: inline-block;
  padding: 6px 12px;
  background: var(--accent);
  color: white;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 16px;
  align-self: flex-start;
  text-transform: uppercase;
}

.featured-title {
  font-size: 1.8rem;
  margin-bottom: 16px;
  line-height: 1.3;
  color: var(--text);
}

.featured-excerpt {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
  flex-grow: 1;
  font-size: 1.05rem;
}
`;

if (!css.includes('.featured-post-card')) {
  fs.appendFileSync(path, newCSS);
  console.log('CSS appended successfully!');
} else {
  console.log('CSS already exists.');
}
