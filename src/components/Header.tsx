import React, { useState } from 'react';
import { Search, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import SearchResults from './SearchResults';

export default function Header() {
  const { toggleProfileModal, auth } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowResults(!!e.target.value);
  };

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600 hover:scale-105 transition-transform">
          Newzwrite
        </h1>
        
        <div className="flex-1 max-w-md mx-4 relative">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search news, profiles, or places..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
          {showResults && <SearchResults query={searchQuery} onClose={() => setShowResults(false)} />}
        </div>

        <button
          onClick={toggleProfileModal}
          className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
        >
          {auth.user?.avatar ? (
            <img 
              src={auth.user.avatar} 
              alt="Profile" 
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <User className="h-6 w-6 text-gray-700" />
          )}
        </button>
      </div>
    </header>
  );
}