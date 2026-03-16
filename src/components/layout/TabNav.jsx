import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Map, BookOpen, Zap, Star } from 'lucide-react';

export const TabNav = () => {
  const activeTab = useGameStore(s => s.activeTab);
  const setActiveTab = useGameStore(s => s.setActiveTab);

  const tabs = [
    { id: 'field', label: 'Campo', icon: Map, color: 'text-poke-green' },
    { id: 'pokemon', label: 'Pokémon', icon: BookOpen, color: 'text-poke-yellow' },
    { id: 'upgrades', label: 'Mejoras', icon: Zap, color: 'text-poke-blue' },
    { id: 'ascensions', label: 'Ascensión', icon: Star, color: 'text-poke-gold' },
  ];

  return (
    <nav className="bg-poke-dark border-b border-poke-panel mb-6">
      <div className="max-w-6xl mx-auto flex justify-around">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col md:flex-row items-center gap-2 px-6 py-4 transition-all relative ${
              activeTab === tab.id ? tab.color : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <tab.icon size={20} />
            <span className="pixel-text text-[8px] md:text-[10px]">{tab.label}</span>
            {activeTab === tab.id && (
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${tab.color.replace('text', 'bg')}`} />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};
