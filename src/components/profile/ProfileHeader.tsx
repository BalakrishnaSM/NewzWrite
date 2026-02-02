import React from 'react';
import { Settings } from 'lucide-react';
import { User } from '../../types';

interface ProfileHeaderProps {
  user: User;
  onLogout: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user, onLogout }) => {
  return (
    <div className="flex items-start gap-8 mb-8">
      <div className="relative group">
        <img
          src={user.profilePicture}
          alt={user.username}
          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
        />
        <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Settings className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-2xl font-semibold">{user.username}</h2>
          <button className="px-4 py-1.5 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            Edit Profile
          </button>
          <button 
            onClick={onLogout}
            className="px-4 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Log Out
          </button>
        </div>

        <div className="flex gap-8 mb-4">
          <div className="text-center">
            <div className="text-xl font-semibold">{user.posts}</div>
            <div className="text-sm text-gray-500">posts</div>
          </div>
          <button className="text-center">
            <div className="text-xl font-semibold">{user.followers}</div>
            <div className="text-sm text-gray-500">followers</div>
          </button>
          <button className="text-center">
            <div className="text-xl font-semibold">{user.following}</div>
            <div className="text-sm text-gray-500">following</div>
          </button>
        </div>

        {user.bio && <p className="text-gray-900 mb-2">{user.bio}</p>}
        {user.website && (
          <a
            href={user.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {user.website}
          </a>
        )}
      </div>
    </div>
  );
};