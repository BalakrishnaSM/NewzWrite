import React from 'react';
import { Home, Globe, PlusSquare, Trophy, Search } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Tab } from '../types';

const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
  { id: 'local', icon: <Home className="h-6 w-6" />, label: 'Local' },
  { id: 'international', icon: <Globe className="h-6 w-6" />, label: 'International' },
  { id: 'create', icon: <PlusSquare className="h-6 w-6" />, label: 'Create' },
  { id: 'sports', icon: <Trophy className="h-6 w-6" />, label: 'Sports' },
  { id: 'research', icon: <Search className="h-6 w-6" />, label: 'Research' },
];

export default function BottomNav() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between">
          {tabs.map(({ id, icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center py-3 px-4 ${
                activeTab === id
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {icon}
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}