import { useState, useEffect, useCallback } from 'react';
import { mockPosts, mockUsers } from '../data/mockData';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    if (!url) { setLoading(false); return; } // guard for dependent fetches
    
    let ignore = false;
    setLoading(true);
    setError(null);
    
    // Simulate network delay
    setTimeout(() => {
      if (ignore) return;
      
      try {
        if (url.includes('/users/')) {
          const id = parseInt(url.split('/').pop());
          const user = mockUsers.find(u => u.id === id);
          if (user) setData(user);
          else throw new Error("User not found");
        } else if (url.endsWith('/posts')) {
          setData(mockPosts);
        } else if (url.includes('/posts/')) {
          const id = parseInt(url.split('/').pop());
          const post = mockPosts.find(p => p.id === id);
          if (post) setData(post);
          else throw new Error("Post not found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 600); // 600ms artificial delay for realism
    
    return () => { ignore = true; };
  }, [url]);

  useEffect(() => {
    const cleanup = fetchData();
    return cleanup;
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
