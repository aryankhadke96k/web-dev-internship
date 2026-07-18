import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, AlertCircle } from 'lucide-react';

const CreateBlog = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content) {
      setError('Please fill out the title and content fields.');
      return;
    }

    const newBlog = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString()
    };

    // Get existing blogs
    const existingBlogs = JSON.parse(localStorage.getItem('demo_blogs') || '[]');
    
    // Save to local storage
    localStorage.setItem('demo_blogs', JSON.stringify([...existingBlogs, newBlog]));

    // Redirect to home
    navigate('/');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div className="page-header" style={{ marginBottom: '30px' }}>
        <h1 className="page-title" style={{ fontSize: '2rem' }}>Write a New Blog</h1>
      </div>

      <div className="glass-panel" style={{ padding: '32px' }}>
        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            border: '1px solid rgba(239, 68, 68, 0.3)',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--danger)'
          }}>
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Blog Title</label>
            <input 
              type="text" 
              name="title"
              className="form-input" 
              placeholder="Enter an engaging title..."
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Author Name (Optional)</label>
            <input 
              type="text" 
              name="author"
              className="form-input" 
              placeholder="Your name or alias"
              value={formData.author}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Blog Content</label>
            <textarea 
              name="content"
              className="form-textarea" 
              placeholder="Write your amazing thoughts here..."
              value={formData.content}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Publish Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
