import React, { useState } from 'react';
import { ThumbsUp, MessageCircle, Share2, Send } from 'lucide-react';
import type { Post as PostType, Comment } from '../types';
import { useStore } from '../store/useStore';
import { formatRelativeTime } from '../utils/dateUtils';

interface PostProps {
  post: PostType;
}

export default function Post({ post }: PostProps) {
  const { auth, toggleLike, addComment, sharePost } = useStore();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.user || !newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      postId: post.id,
      userId: auth.user.id,
      content: newComment,
      timestamp: new Date().toISOString(),
      author: auth.user,
    };

    addComment(post.id, comment);
    setNewComment('');
  };

  return (
    <article className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start space-x-4">
        <img
          src={post.author?.avatar || `https://api.dicebear.com/7.x/avatars/svg?seed=${post.userId}`}
          alt="Avatar"
          className="w-12 h-12 rounded-full hover:scale-105 transition-transform"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              {post.author?.name || 'Anonymous'}
            </h3>
            <span className="text-sm text-gray-500">
              {formatRelativeTime(post.timestamp)}
            </span>
          </div>

          <h2 className="text-xl font-bold mt-2 mb-4 text-gray-800">
            {post.title}
          </h2>
          
          {post.media && post.media.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              {post.media.map((item, index) => (
                <div key={index} className="relative group">
                  {item.type === 'image' ? (
                    <img
                      src={item.url}
                      alt=""
                      className="rounded-lg w-full h-48 object-cover transform transition-transform group-hover:scale-[1.02]"
                    />
                  ) : (
                    <video
                      src={item.url}
                      controls
                      className="rounded-lg w-full h-48 object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          <p className="mt-4 text-gray-700">{post.content}</p>

          <div className="mt-4 flex items-center space-x-4">
            <button
              onClick={() => toggleLike(post.id)}
              className={`flex items-center space-x-2 ${
                post.isLiked ? 'text-blue-600' : 'text-gray-500'
              } hover:scale-105 transition-transform`}
            >
              <ThumbsUp
                className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`}
              />
              <span>{post.likes}</span>
            </button>
            
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{post.comments?.length || 0}</span>
            </button>

            <button
              onClick={() => sharePost(post.id)}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 hover:scale-105 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {showComments && (
            <div className="mt-4 space-y-4">
              {post.comments?.map((comment) => (
                <div key={comment.id} className="flex space-x-3 animate-fadeIn">
                  <img
                    src={comment.author?.avatar || `https://api.dicebear.com/7.x/avatars/svg?seed=${comment.userId}`}
                    alt=""
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1 bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">
                        {comment.author?.name || 'Anonymous'}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatRelativeTime(comment.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{comment.content}</p>
                  </div>
                </div>
              ))}

              <form onSubmit={handleAddComment} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button
                  type="submit"
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  disabled={!newComment.trim()}
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}