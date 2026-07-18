import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, FileText } from 'lucide-react';

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // Fetch blogs from local storage
    const savedBlogs = JSON.parse(localStorage.getItem('demo_blogs') || '[]');
    setBlogs(savedBlogs.sort((a, b) => b.id - a.id)); // Newest first
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Latest Articles</h1>
        <p className="page-subtitle">
          Explore our collection of insightful thoughts and tutorials, powered by your browser's local storage.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="glass-panel empty-state">
          <FileText size={48} className="empty-state-icon" />
          <h3>No blogs found</h3>
          <p style={{ marginTop: '12px', marginBottom: '24px' }}>
            It looks a little empty here. Be the first to share your thoughts!
          </p>
          <Link to="/create" className="btn btn-primary">
            Create a Blog
          </Link>
        </div>
      ) : (
        <div className="blog-grid">
          {blogs.map((blog) => (
            <div key={blog.id} className="glass-panel blog-card">
              <div className="blog-date">
                <Calendar size={14} />
                {new Date(blog.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <h2 className="blog-title">{blog.title}</h2>
              <p className="blog-excerpt">
                {blog.content.substring(0, 150)}...
              </p>
              <div className="blog-footer">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  By {blog.author || 'Anonymous'}
                </span>
                <Link to={`/blog/${blog.id}`} className="read-more">
                  Read More <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
