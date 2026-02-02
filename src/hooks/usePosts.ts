import { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import type { Post } from '../types';

export function usePosts(page: number, limit: number) {
  const { posts, activeTab } = useStore();
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        // Filter posts based on active tab
        const filtered = posts.filter(post => 
          activeTab === 'create' ? true : post.category === activeTab
        );
        
        // Simulate pagination
        const start = 0;
        const end = page * limit;
        const paginatedPosts = filtered.slice(start, end);
        
        setFilteredPosts(paginatedPosts);
        setHasMore(paginatedPosts.length < filtered.length);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [page, limit, posts, activeTab]);

  return { posts: filteredPosts, loading, hasMore };
}