import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import type { Post } from '../../types';
import { useStore } from '../../store/useStore';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const { toggleLike, toggleSave } = useStore();

  return (
    <article className="bg-white rounded-lg shadow-md mb-6 overflow-hidden">
      <div className="p-4 flex items-center justify-between border-b">
        <div className="flex items-center gap-3">
          <img
            src={post.author.profilePicture}
            alt={post.author.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-medium">{post.author.username}</h3>
            <span className="text-sm text-gray-500">{post.category}</span>
          </div>
        </div>
        <button className="text-gray-500">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {post.media && post.media.length > 0 && (
        <div className="relative aspect-square">
          {post.media[0].type === 'image' ? (
            <img
              src={post.media[0].url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              src={post.media[0].url}
              className="w-full h-full object-cover"
              controls
            />
          )}
        </div>
      )}

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleLike(post.id)}
              className={post.isLiked ? 'text-red-500' : 'text-gray-700'}
            >
              <Heart className={`w-6 h-6 ${post.isLiked ? 'fill-current' : ''}`} />
            </motion.button>
            <button onClick={() => setShowComments(!showComments)}>
              <MessageCircle className="w-6 h-6 text-gray-700" />
            </button>
            <button>
              <Share2 className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleSave(post.id)}
            className={post.isSaved ? 'text-primary-600' : 'text-gray-700'}
          >
            <Bookmark className={`w-6 h-6 ${post.isSaved ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        <h2 className="font-semibold text-lg mb-2">{post.title}</h2>
        <p className="text-gray-800 mb-2">{post.content}</p>

        {post.likes > 0 && (
          <p className="font-medium text-gray-900 mb-2">
            {post.likes.toLocaleString()} likes
          </p>
        )}

        {post.comments.length > 0 && (
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-gray-500 text-sm"
          >
            View all {post.comments.length} comments
          </button>
        )}

        <p className="text-xs text-gray-500 mt-2">
          {format(new Date(post.createdAt), 'MMMM d, yyyy')}
        </p>
      </div>

      {showComments && (
        <div className="border-t p-4 bg-gray-50">
          <div className="space-y-4">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-3">
                <img
                  src={comment.user.profilePicture}
                  alt={comment.user.username}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p>
                    <span className="font-medium">{comment.user.username}</span>{' '}
                    {comment.content}
                  </p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>{format(new Date(comment.createdAt), 'MMM d')}</span>
                    <span>{comment.likes} likes</span>
                    <button>Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};