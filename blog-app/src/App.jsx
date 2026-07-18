import { Routes, Route } from 'react-router-dom';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    <div className="app-container app">
      <header className="site-header" style={{ textAlign: 'center', padding: '24px 0', borderBottom: '1px solid var(--glass-border)', background: 'var(--glass-bg)' }}>
        <h1 style={{ fontSize: '2rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Maharashtra Blog
        </h1>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
