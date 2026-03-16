import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { UPGRADES } from '../../data/upgrades';
import { UpgradeNode } from './UpgradeNode';
import { formatNumber } from '../../lib/utils';
import { Heart } from 'lucide-react';

export const UpgradeTree = () => {
  const friendship = useGameStore(s => s.friendship);
  
  const branches = [
    { id: 'walk', label: 'PASEO', icon: '🏃' },
    { id: 'food', label: 'COMIDA', icon: '🍓' },
    { id: 'train', label: 'EQUIPO', icon: '🎽' },
    { id: 'bond', label: 'VÍNCULO', icon: '🤝' },
    { id: 'special', label: 'ESPECIAL', icon: '✨' },
  ];

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex items-center justify-between bg-poke-darker p-4 rounded-2xl border-2 border-poke-panel shadow-lg mb-8">
        <h2 className="pixel-text text-sm text-poke-yellow">Mejoras Pasivas</h2>
        <div className="flex items-center gap-2 text-poke-friend">
          <Heart size={16} fill="currentColor" />
          <span className="pixel-text text-xs">{formatNumber(friendship)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {branches.map(branch => (
          <div key={branch.id} className="space-y-4">
            <div className="flex items-center gap-2 bg-poke-panel/50 p-2 rounded-xl justify-center border border-blue-900/30">
              <span className="text-sm">{branch.icon}</span>
              <span className="pixel-text text-[8px] text-blue-300 font-bold">{branch.label}</span>
            </div>
            
            <div className="flex flex-col gap-3">
              {UPGRADES.filter(u => u.branch === branch.id).map(upgrade => (
                <UpgradeNode key={upgrade.id} upgrade={upgrade} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
