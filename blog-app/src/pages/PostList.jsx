import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { RotateCcw, Heart, Share2 } from 'lucide-react';

function PostList() {
  const { data: posts, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/posts');
  const [query, setQuery] = useState('');
  const [userIdFilter, setUserIdFilter] = useState('');
  const [likedPosts, setLikedPosts] = useState({});
  
  const debouncedQuery = useDebounce(query, 300);

  const toggleLike = (e, postId) => {
    e.preventDefault();
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  if (loading) {
    return (
      <div className="animate-fade-in" style={{ padding: '40px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="post-grid blog-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="post-card glass-panel blog-card skeleton">
              <div className="skeleton-title"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-text short"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state error-box">
        <h2 style={{ marginBottom: '16px', color: 'var(--danger)' }}>Couldn't load posts</h2>
        <p style={{ marginBottom: '24px' }}>{error}</p>
        <button onClick={refetch} className="btn btn-primary">
          <RotateCcw size={16} /> Retry
        </button>
      </div>
    );
  }

  const filtered = posts ? posts.filter(post => {
    const queryLower = debouncedQuery.toLowerCase();
    const matchesText = post.title.toLowerCase().includes(queryLower) || 
                        post.body.toLowerCase().includes(queryLower);
    const matchesUser = userIdFilter === '' || post.userId.toString() === userIdFilter;
    return matchesText && matchesUser;
  }) : [];

  const userIds = [1, 2, 3, 4];

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <h1 className="page-title">All Posts</h1>
        <p className="page-subtitle">Fetching data from JSONPlaceholder API</p>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto 30px', display: 'flex', gap: '16px', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="text"
            className="form-input search-input"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search in title or body..."
            style={{ flex: 1 }}
          />
          <select 
            className="form-input" 
            style={{ width: '180px' }}
            value={userIdFilter}
            onChange={e => setUserIdFilter(e.target.value)}
          >
            <option value="">All Users</option>
            {userIds.map(id => (
              <option key={id} value={id}>User {id}</option>
            ))}
          </select>
        </div>
        <p className="result-count" style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.9rem' }}>
          {filtered.length} of {posts.length} posts
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No posts found.</h3>
          <p>Try adjusting your search query or user filter.</p>
        </div>
      ) : (
        <div className="post-grid blog-grid" style={{ marginTop: '20px' }}>
          {filtered.map(post => (
            <Link key={post.id} to={`/posts/${post.id}`} className="post-card glass-panel blog-card" style={{ textDecoration: 'none' }}>
              <div className="card-image-wrapper">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="card-image"
                  loading="lazy"
                />
              </div>
              <div className="blog-content">
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.body.slice(0, 200)}...</p>
                <div className="blog-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
                  <div className="action-icons" style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)' }}>
                    <button 
                      className="icon-btn" 
                      onClick={(e) => toggleLike(e, post.id)} 
                      style={{ background: 'none', border: 'none', color: likedPosts[post.id] ? '#ef4444' : 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s' }} 
                      onMouseOver={(e) => !likedPosts[post.id] && (e.currentTarget.style.color = 'var(--accent)')} 
                      onMouseOut={(e) => !likedPosts[post.id] && (e.currentTarget.style.color = 'inherit')}
                    >
                      <Heart size={20} fill={likedPosts[post.id] ? '#ef4444' : 'none'} />
                    </button>
                    <button className="icon-btn" onClick={(e) => e.preventDefault()} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
                      <Share2 size={20} />
                    </button>
                  </div>
                  <span className="read-more">Read More →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;
