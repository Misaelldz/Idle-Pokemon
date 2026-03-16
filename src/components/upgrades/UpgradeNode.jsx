import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { formatNumber } from '../../lib/utils';
import { Check, Lock } from 'lucide-react';

export const UpgradeNode = ({ upgrade }) => {
  const friendship = useGameStore(s => s.friendship);
  const purchasedUpgrades = useGameStore(s => s.purchasedUpgrades);
  const buyUpgrade = useGameStore(s => s.buyUpgrade);

  const isPurchased = purchasedUpgrades.includes(upgrade.id);
  const canAfford = friendship >= upgrade.cost;
  
  // Check requirements
  const hasRequirements = upgrade.requires.every(reqId => purchasedUpgrades.includes(reqId));

  if (!hasRequirements && !isPurchased) {
    return (
      <div className="group relative">
        <div className="game-panel p-3 opacity-40 grayscale flex flex-col items-center gap-2 border-dashed border-gray-700">
          <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center border-2 border-gray-800">
            <Lock size={20} className="text-gray-700" />
          </div>
          <p className="pixel-text text-[6px] text-gray-700 uppercase">BLOQUEADO</p>
        </div>
        <div className="absolute inset-0 z-10 hidden group-hover:flex items-center justify-center p-4">
           <div className="bg-black/95 text-[6px] pixel-text text-red-500 border border-red-900/50 p-2 rounded shadow-2xl leading-relaxed text-center">
             NECESITA: {upgrade.requires.join(', ')}
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`game-panel p-3 relative group transition-all duration-300 ${
      isPurchased ? 'border-poke-green bg-green-950/20' : 'hover:border-poke-blue/50'
    }`}>
      <div className="flex flex-col items-center gap-2">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 shadow-inner transition-transform group-hover:scale-110 ${
          isPurchased ? 'bg-poke-green border-green-800 text-white' : 'bg-poke-darker border-poke-panel text-3xl'
        }`}>
          {isPurchased ? <Check size={24} /> : <span>{upgrade.icon}</span>}
        </div>
        
        <div className="text-center w-full">
          <h4 className={`pixel-text text-[7px] truncate ${isPurchased ? 'text-poke-green' : 'text-white'}`}>
            {upgrade.name}
          </h4>
          
          {!isPurchased && (
            <button
              onClick={() => buyUpgrade(upgrade.id)}
              disabled={!canAfford}
              className={`btn-pixel mt-2 w-full text-[6px] ${
                canAfford ? 'bg-poke-blue text-white' : 'bg-gray-950/50 text-gray-600 grayscale'
              }`}
            >
              {formatNumber(upgrade.cost)} 💙
            </button>
          )}

          {isPurchased && (
             <div className="mt-1 text-[6px] pixel-text text-poke-green/60 uppercase">COMPRADO</div>
          )}
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 hidden group-hover:block z-50">
        <div className="bg-poke-darker border-2 border-poke-panel p-3 rounded-xl shadow-2xl space-y-2">
          <p className="pixel-text text-[8px] text-poke-yellow">{upgrade.name}</p>
          <p className="text-[10px] text-gray-400 leading-relaxed font-ui">{upgrade.description}</p>
          <div className="pt-2 border-t border-gray-800">
            <p className="text-[10px] text-poke-green flex items-center gap-1">
              <span className="font-bold">Efecto:</span> {upgrade.effect.type.replace('_', ' ')} x{upgrade.effect.value}
            </p>
          </div>
        </div>
        <div className="w-3 h-3 bg-poke-darker border-b-2 border-r-2 border-poke-panel rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
      </div>
    </div>
  );
};
