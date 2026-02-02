import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { ProfileHeader } from './ProfileHeader';
import { ProfileHighlights } from './ProfileHighlights';
import { ProfileTabs } from './ProfileTabs';
import { ProfileGrid } from './ProfileGrid';

export const ProfileModal: React.FC = () => {
  const { user, isProfileModalOpen, setProfileModalOpen, logout } = useStore();
  const [activeTab, setActiveTab] = React.useState<'posts' | 'saved'>('posts');

  if (!user || !isProfileModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 overflow-y-auto"
        onClick={() => setProfileModalOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl mx-auto my-8 bg-white rounded-xl shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <ProfileHeader user={user} onLogout={logout} />
            
            {user.highlights && user.highlights.length > 0 && (
              <ProfileHighlights highlights={user.highlights} />
            )}
            
            <ProfileTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
            
            <ProfileGrid />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};