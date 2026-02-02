import React, { useState, useEffect } from 'react';
import Post from './Post';
import { useInView } from 'react-intersection-observer';
import { Loader2 } from 'lucide-react';
import type { Post as PostType } from '../types';
import { usePosts } from '../hooks/usePosts';

const POSTS_PER_PAGE = 5;

export default function NewsFeed() {
  const [page, setPage] = useState(1);
  const { posts, loading, hasMore } = usePosts(page, POSTS_PER_PAGE);
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '100px',
  });

  useEffect(() => {
    if (inView && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  }, [inView, hasMore, loading]);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="space-y-6">
        {posts.map((post: PostType) => (
          <Post key={post.id} post={post} />
        ))}
        {loading && (
          <div className="flex justify-center p-4">
            <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
          </div>
        )}
        <div ref={ref} className="h-10" />
      </div>
    </div>
  );
}