import React from 'react';
import { Trash2 } from 'lucide-react';
import type { Post } from '../types';
import { useStore } from '../store/useStore';

interface PostCardProps {
  post: Post;
  showDelete?: boolean;
}

export default function PostCard({ post, showDelete = false }: PostCardProps) {
  const { deletePost } = useStore();

  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium text-blue-600">
          {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
        </span>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {new Date(post.timestamp).toLocaleDateString()}
          </span>
          {showDelete && (
            <button
              onClick={() => deletePost(post.id)}
              className="p-1 text-red-500 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      <h3 className="font-bold text-lg mb-2">{post.title}</h3>
      
      {post.media && post.media.length > 0 && (
        <div className="mb-3 grid grid-cols-2 gap-2">
          {post.media.map((item, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden">
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt=""
                  className="w-full h-32 object-cover"
                />
              ) : (
                <video
                  src={item.url}
                  className="w-full h-32 object-cover"
                  controls
                />
              )}
            </div>
          ))}
        </div>
      )}
      
      <p className="text-gray-800">{post.content}</p>
      
      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
        <span>{post.likes} likes</span>
        <span>{post.comments?.length || 0} comments</span>
      </div>
    </div>
  );
}