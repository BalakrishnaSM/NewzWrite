import React from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import NewsFeed from './components/NewsFeed';
import ProfileModal from './components/ProfileModal';
import CreatePost from './components/CreatePost';
import AuthModal from './components/AuthModal';
import { useStore } from './store/useStore';

function App() {
  const { activeTab, auth } = useStore();

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="pt-16 pb-20">
        {auth.isAuthenticated ? (
          activeTab === 'create' ? (
            <CreatePost />
          ) : (
            <NewsFeed />
          )
        ) : (
          <div className="flex items-center justify-center h-[calc(100vh-9rem)]">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Welcome to Newzwrite
              </h2>
              <p className="text-gray-600 mb-6">
                Please login or register to continue
              </p>
              <button
                onClick={() => useStore.getState().toggleLoginModal()}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </main>
      <BottomNav />
      <ProfileModal />
      <AuthModal />
    </div>
  );
}

export default App;