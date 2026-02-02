import React from 'react';
import { Link } from 'react-router-dom';
import { Search, User, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const { setProfileModalOpen, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary-600">
          Newzwrite
        </Link>
        
        <div className="flex items-center gap-4 flex-1 max-w-md mx-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search profiles..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setProfileModalOpen(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-700"
          >
            <User className="w-6 h-6" />
          </button>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full hover:bg-red-50 transition-colors text-red-500"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};