import React, { useState } from 'react';
import { Camera, Image, Video, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Post } from '../types';
import MediaUpload from './MediaUpload';
import CameraModal from './CameraModal';
import CreateMenu from './CreateMenu';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'local' | 'international' | 'sports' | 'research'>('local');
  const [media, setMedia] = useState<{ type: 'image' | 'video'; url: string }[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const { addPost, setActiveTab, auth } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.user) return;

    const newPost: Post = {
      id: Date.now().toString(),
      userId: auth.user.id,
      title,
      content,
      category,
      media,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: [],
      author: auth.user,
    };

    addPost(newPost);
    setActiveTab(category);
    
    // Reset form
    setTitle('');
    setContent('');
    setCategory('local');
    setMedia([]);
  };

  const handleMediaAdd = (newMedia: { type: 'image' | 'video'; url: string }) => {
    setMedia([...media, newMedia]);
    setShowMenu(false);
  };

  const handleMediaRemove = (index: number) => {
    setMedia(media.filter((_, i) => i !== index));
  };

  if (!auth.user) {
    return (
      <div className="max-w-2xl mx-auto p-4 text-center">
        <p className="text-gray-600">Please login to create posts</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as typeof category)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="local">Local News</option>
            <option value="international">International News</option>
            <option value="sports">Sports</option>
            <option value="research">Research</option>
          </select>

          <textarea
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {media.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {media.map((item, index) => (
                <div key={index} className="relative">
                  {item.type === 'image' ? (
                    <img src={item.url} alt="" className="rounded-lg w-full h-48 object-cover" />
                  ) : (
                    <video src={item.url} className="rounded-lg w-full h-48 object-cover" />
                  )}
                  <button
                    type="button"
                    onClick={() => handleMediaRemove(index)}
                    className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => setShowMenu(true)}
              className="text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg"
            >
              Add Media
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              disabled={!content.trim()}
            >
              Post
            </button>
          </div>
        </div>
      </form>

      {showMenu && (
        <CreateMenu onClose={() => setShowMenu(false)} onMediaAdd={handleMediaAdd} />
      )}
    </div>
  );
}