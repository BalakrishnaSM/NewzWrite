import React, { useState, useRef } from 'react';
import { X, UserMinus, LogOut, Pencil, Camera, Save } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Post } from '../types';
import PostCard from './PostCard';

export default function ProfileModal() {
  const { isProfileModalOpen, toggleProfileModal, auth, posts, logout, updateProfile, deletePost } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedBio, setEditedBio] = useState(auth.user?.bio || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isProfileModalOpen || !auth.user) return null;

  const userPosts = posts.filter(post => post.userId === auth.user?.id);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfile({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    updateProfile({ bio: editedBio });
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-start space-x-4">
                <div className="relative group">
                  <img
                    src={auth.user.avatar}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Camera className="h-6 w-6 text-white" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold">{auth.user.name}</h2>
                  <p className="text-gray-600">@{auth.user.username}</p>
                  <p className="text-gray-600 text-sm">{auth.user.email}</p>
                </div>
              </div>

              <div className="mt-4">
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editedBio}
                      onChange={(e) => setEditedBio(e.target.value)}
                      placeholder="Write something about yourself..."
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      rows={3}
                    />
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-1"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative group">
                    <p className="text-gray-700 mt-2">{auth.user.bio || 'No bio yet'}</p>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="absolute top-0 right-0 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Pencil className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={toggleProfileModal}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex justify-around mb-6">
            <div className="text-center">
              <div className="font-bold">{userPosts.length}</div>
              <div className="text-gray-600">Posts</div>
            </div>
            <div className="text-center">
              <div className="font-bold">{auth.user.followers}</div>
              <div className="text-gray-600">Followers</div>
            </div>
            <div className="text-center">
              <div className="font-bold">{auth.user.following}</div>
              <div className="text-gray-600">Following</div>
            </div>
          </div>

          <div className="flex space-x-2 mb-6">
            <button
              onClick={() => {
                logout();
                toggleProfileModal();
              }}
              className="w-full py-2 px-4 bg-red-600 text-white rounded-lg flex items-center justify-center space-x-2 hover:bg-red-700 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">My Posts</h3>
            <div className="space-y-4">
              {userPosts.map((post: Post) => (
                <PostCard key={post.id} post={post} showDelete />
              ))}
              {userPosts.length === 0 && (
                <p className="text-center text-gray-500">No posts yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}