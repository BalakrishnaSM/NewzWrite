import React from 'react';
import type { User } from '../../types';

interface ProfileHighlightsProps {
  highlights: NonNullable<User['highlights']>;
}

export const ProfileHighlights: React.FC<ProfileHighlightsProps> = ({ highlights }) => {
  return (
    <div className="mb-8 overflow-x-auto">
      <div className="flex gap-4">
        {highlights.map((highlight) => (
          <div key={highlight.id} className="flex-shrink-0 text-center">
            <div className="w-16 h-16 rounded-full border-2 border-gray-200 p-0.5 mb-1">
              <img
                src={highlight.coverImage}
                alt={highlight.title}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <span className="text-xs text-gray-500">{highlight.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};