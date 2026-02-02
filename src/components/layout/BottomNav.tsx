import React from 'react';
import { Home, Globe, PlusSquare, Trophy, Search } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';

const tabs = [
  { id: 'local', icon: Home, label: 'Local' },
  { id: 'international', icon: Globe, label: 'International' },
  { id: 'create', icon: PlusSquare, label: 'Create' },
  { id: 'sports', icon: Trophy, label: 'Sports' },
  { id: 'research', icon: Search, label: 'Research' },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useStore();
  const navigate = useNavigate();

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (id === 'create') {
      navigate('/create');
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => handleTabClick(id)}
              className={`flex flex-col items-center py-3 px-4 flex-1 transition-colors ${
                activeTab === id
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-primary-600'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};