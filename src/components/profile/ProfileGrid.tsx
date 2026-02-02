import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

export const ProfileGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-1 mt-1">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className="aspect-square relative group cursor-pointer"
        >
          <img
            src={`https://source.unsplash.com/random/300x300?sig=${i}`}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-white">
              <Heart className="w-6 h-6" />
              <span className="font-medium">123</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <MessageCircle className="w-6 h-6" />
              <span className="font-medium">45</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};