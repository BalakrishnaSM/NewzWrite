import React from 'react';
import { PostCard } from '../post/PostCard';
import { useStore } from '../../store/useStore';
import { BottomNav } from '../layout/BottomNav';

export const Feed: React.FC = () => {
  const { posts, activeTab } = useStore();

  const filteredPosts = posts.filter(
    (post) => activeTab === 'research' || post.category === activeTab
  );

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 pt-20 pb-20">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <BottomNav />
    </>
  );
};