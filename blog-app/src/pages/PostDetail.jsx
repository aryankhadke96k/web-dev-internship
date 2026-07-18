import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { ArrowLeft, User, RotateCcw } from 'lucide-react';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading: postLoading, error: postError, refetch: refetchPost } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  
  const { data: author, loading: authorLoading, error: authorError, refetch: refetchAuthor } = useFetch(
    post ? `https://jsonplaceholder.typicode.com/users/${post.userId}` : null
  );

  const loading = postLoading || (post && authorLoading);
  const error = postError || authorError;

  const handleRetry = () => {
    if (postError) refetchPost();
    if (authorError) refetchAuthor();
  };

  if (loading) {
    return (
      <article className="animate-fade-in blog-article">
        <div className="skeleton" style={{ padding: '40px' }}>
          <div className="skeleton-title" style={{ height: '48px', width: '60%', margin: '0 auto 24px' }}></div>
          <div className="skeleton-text short" style={{ margin: '0 auto 40px' }}></div>
          
          <div className="glass-panel" style={{ padding: '40px', background: 'transparent', boxShadow: 'none', border: 'none' }}>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text short"></div>
          </div>
        </div>
      </article>
    );
  }

  if (error) {
    return (
      <div className="empty-state error-box">
        <h2 style={{ marginBottom: '16px', color: 'var(--danger)' }}>Failed to load post details</h2>
        <p style={{ marginBottom: '24px' }}>{error}</p>
        <button onClick={handleRetry} className="btn btn-primary">
          <RotateCcw size={16} /> Retry
        </button>
      </div>
    );
  }

  return (
    <article className="animate-fade-in blog-article post-detail">
      <button 
        className="btn btn-secondary back-btn" 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '30px' }}
      >
        <ArrowLeft size={16} /> Back to posts
      </button>
      
      <div className="article-header">
        <div className="hero-image-wrapper">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="hero-image" 
          />
        </div>
        <h1 className="article-title">{post.title}</h1>
        {author && (
          <p className="byline meta-item" style={{ justifyContent: 'center', margin: '16px 0' }}>
            <User size={16} /> By {author.name}
          </p>
        )}
      </div>

      <div className="glass-panel" style={{ padding: '40px' }}>
        <p className="article-content">
          {post.body}
        </p>
      </div>
    </article>
  );
}

export default PostDetail;
