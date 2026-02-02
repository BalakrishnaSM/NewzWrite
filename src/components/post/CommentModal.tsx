import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { format } from 'date-fns';
import { useStore } from '../../store/useStore';
import type { Post, Comment } from '../../types';

interface CommentModalProps {
  post: Post;
  onClose: () => void;
}

export const CommentModal: React.FC<CommentModalProps> = ({ post, onClose }) => {
  const { user, addComment } = useStore();
  const [comment, setComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    await addComment(post.id, comment);
    setComment('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl max-w-md w-full max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Comments</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {post.comments.map((comment: Comment) => (
            <div key={comment.id} className="flex items-start gap-3">
              <img
                src={comment.user.profilePicture}
                alt={comment.user.username}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1">
                <p>
                  <span className="font-medium">{comment.user.username}</span>{' '}
                  {comment.content}
                </p>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                  <span>{format(new Date(comment.createdAt), 'MMM d')}</span>
                  <span>{comment.likes} likes</span>
                  <button className="hover:text-gray-700">Reply</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="border-t p-4">
          <div className="flex items-center gap-3">
            <img
              src={user?.profilePicture}
              alt={user?.username}
              className="w-8 h-8 rounded-full object-cover"
            />
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              disabled={!comment.trim()}
              className="text-primary-500 disabled:text-gray-400"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};