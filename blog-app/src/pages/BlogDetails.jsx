import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Trash2 } from 'lucide-react';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existingBlogs = JSON.parse(localStorage.getItem('demo_blogs') || '[]');
    const foundBlog = existingBlogs.find(b => b.id === parseInt(id));
    
    if (foundBlog) {
      setBlog(foundBlog);
    }
    setLoading(false);
  }, [id]);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      const existingBlogs = JSON.parse(localStorage.getItem('demo_blogs') || '[]');
      const updatedBlogs = existingBlogs.filter(b => b.id !== parseInt(id));
      localStorage.setItem('demo_blogs', JSON.stringify(updatedBlogs));
      navigate('/');
    }
  };

  if (loading) {
    return <div className="empty-state">Loading...</div>;
  }

  if (!blog) {
    return (
      <div className="empty-state">
        <h2>Blog Not Found</h2>
        <p style={{ marginTop: '12px', marginBottom: '24px' }}>
          The blog post you're looking for doesn't exist or has been deleted.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in blog-article">
      <Link to="/" className="read-more" style={{ marginBottom: '30px', display: 'inline-flex' }}>
        <ArrowLeft size={16} /> Back to all blogs
      </Link>
      
      <div className="article-header">
        <h1 className="article-title">{blog.title}</h1>
        <div className="article-meta">
          <div className="meta-item">
            <User size={16} />
            {blog.author || 'Anonymous'}
          </div>
          <div className="meta-item">
            <Calendar size={16} />
            {new Date(blog.date).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '40px' }}>
        <div className="article-content">
          {blog.content}
        </div>
        
        <div className="article-actions">
          <button className="btn btn-danger" onClick={handleDelete}>
            <Trash2 size={16} /> Delete Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
