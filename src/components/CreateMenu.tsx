import React from 'react';
import { Camera, Image, Video, X } from 'lucide-react';
import { useStore } from '../store/useStore';

interface CreateMenuProps {
  onClose: () => void;
  onMediaAdd: (media: { type: 'image' | 'video'; url: string }) => void;
}

export default function CreateMenu({ onClose, onMediaAdd }: CreateMenuProps) {
  const { toggleCameraModal } = useStore();

  const handleFileUpload = (type: 'image' | 'video') => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'image' ? 'image/*' : 'video/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        onMediaAdd({ type, url });
      }
    };
    input.click();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-center sm:items-center">
      <div className="bg-white w-full max-w-md rounded-t-xl sm:rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Add Media</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => {
              toggleCameraModal();
              onClose();
            }}
            className="w-full flex items-center space-x-3 p-4 hover:bg-gray-50 rounded-lg"
          >
            <Camera className="w-6 h-6 text-blue-600" />
            <span>Take Photo/Video</span>
          </button>

          <button
            onClick={() => handleFileUpload('image')}
            className="w-full flex items-center space-x-3 p-4 hover:bg-gray-50 rounded-lg"
          >
            <Image className="w-6 h-6 text-blue-600" />
            <span>Upload Photo</span>
          </button>

          <button
            onClick={() => handleFileUpload('video')}
            className="w-full flex items-center space-x-3 p-4 hover:bg-gray-50 rounded-lg"
          >
            <Video className="w-6 h-6 text-blue-600" />
            <span>Upload Video</span>
          </button>
        </div>
      </div>
    </div>
  );
}