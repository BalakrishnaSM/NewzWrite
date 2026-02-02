import React from 'react';
import { Grid, Bookmark } from 'lucide-react';

interface ProfileTabsProps {
  activeTab: 'posts' | 'saved';
  onTabChange: (tab: 'posts' | 'saved') => void;
}

export const ProfileTabs: React.FC<ProfileTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="border-t">
      <div className="flex justify-center -mb-px">
        <button
          onClick={() => onTabChange('posts')}
          className={`flex items-center gap-2 px-8 py-4 border-t-2 transition-colors ${
            activeTab === 'posts'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span>Posts</span>
        </button>
        <button
          onClick={() => onTabChange('saved')}
          className={`flex items-center gap-2 px-8 py-4 border-t-2 transition-colors ${
            activeTab === 'saved'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500'
          }`}
        >
          <Bookmark className="w-5 h-5" />
          <span>Saved</span>
        </button>
      </div>
    </div>
  );
};