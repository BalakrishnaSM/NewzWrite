import React from 'react';
import { motion } from 'framer-motion';
import { X, Facebook, Twitter, WhatsApp, Link2, Mail } from 'lucide-react';

interface ShareModalProps {
  postId: string;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ postId, onClose }) => {
  const shareUrl = `${window.location.origin}/post/${postId}`;

  const shareOptions = [
    {
      name: 'Facebook',
      icon: Facebook,
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank'),
    },
    {
      name: 'Twitter',
      icon: Twitter,
      action: () => window.open(`https://twitter.com/intent/tweet?url=${shareUrl}`, '_blank'),
    },
    {
      name: 'WhatsApp',
      icon: WhatsApp,
      action: () => window.open(`https://wa.me/?text=${shareUrl}`, '_blank'),
    },
    {
      name: 'Email',
      icon: Mail,
      action: () => window.open(`mailto:?body=${shareUrl}`, '_blank'),
    },
    {
      name: 'Copy Link',
      icon: Link2,
      action: () => {
        navigator.clipboard.writeText(shareUrl);
        alert('Link copied to clipboard!');
      },
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl max-w-sm w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Share Post</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {shareOptions.map(({ name, icon: Icon, action }) => (
            <button
              key={name}
              onClick={action}
              className="w-full flex items-center gap-4 p-3 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Icon className="w-6 h-6" />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};