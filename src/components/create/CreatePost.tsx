import React, { useState } from 'react';
import { Camera, Upload, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';

export const CreatePost: React.FC = () => {
  const { createPost, setActiveTab } = useStore();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('local');
  const [media, setMedia] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleMediaSelect = (files: FileList | null) => {
    if (files) {
      const newFiles = Array.from(files);
      setMedia([...media, ...newFiles]);
      
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeMedia = (index: number) => {
    setMedia(media.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const mediaUrls = previews.map((preview, index) => ({
      type: media[index].type.startsWith('image/') ? 'image' : 'video',
      url: preview,
    }));

    await createPost({
      title,
      content,
      category,
      media: mediaUrls,
    });

    setTitle('');
    setContent('');
    setCategory('local');
    setMedia([]);
    setPreviews([]);
    setActiveTab(category);
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto p-4 mt-16 mb-20">
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
          className="w-full p-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full p-3 bg-white border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="local">Local News</option>
          <option value="international">International News</option>
          <option value="sports">Sports</option>
          <option value="research">Research</option>
        </select>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your news content..."
          required
          className="w-full p-3 bg-white border border-gray-200 rounded-lg h-32 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />

        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            className="flex items-center justify-center gap-2 p-4 bg-primary-50 border border-primary-200 text-primary-700 rounded-lg hover:bg-primary-100 transition-all"
            onClick={() => document.getElementById('camera-input')?.click()}
          >
            <Camera className="w-5 h-5" />
            <span>Take Photo</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            className="flex items-center justify-center gap-2 p-4 bg-secondary-50 border border-secondary-200 text-secondary-700 rounded-lg hover:bg-secondary-100 transition-all"
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <Upload className="w-5 h-5" />
            <span>Upload Media</span>
          </motion.button>
        </div>

        <input
          id="camera-input"
          type="file"
          accept="image/*,video/*"
          capture
          className="hidden"
          onChange={(e) => handleMediaSelect(e.target.files)}
        />

        <input
          id="file-input"
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={(e) => handleMediaSelect(e.target.files)}
        />

        {previews.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {previews.map((preview, index) => (
              <div key={index} className="relative group">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg border border-gray-200"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  type="button"
                  onClick={() => removeMedia(index)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>
            ))}
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-all"
        >
          Publish Post
        </motion.button>
      </form>
    </div>
  );
};