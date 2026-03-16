import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ASCENSION_BONUSES } from '../../data/ascensions';
import { Sparkles, TrendingUp } from 'lucide-react';

export const AscensionBonusWidget = () => {
  const purchasedAscensions = useGameStore(s => s.purchasedAscensions);

  if (purchasedAscensions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-4 px-2">
      <div className="flex items-center gap-1.5 bg-poke-gold/10 px-2 py-1 rounded-md border border-poke-gold/20">
        <Sparkles size={10} className="text-poke-gold" />
        <span className="text-[7px] pixel-text text-poke-gold/80 uppercase">Bonuses de Ascensión:</span>
      </div>
      {purchasedAscensions.map(id => {
        const bonus = ASCENSION_BONUSES.find(b => b.id === id);
        if (!bonus) return null;
        return (
          <div key={id} className="flex items-center gap-1.5 bg-cyan-950/30 px-2 py-1 rounded-md border border-cyan-800/20 group relative cursor-help">
            <TrendingUp size={10} className="text-cyan-400" />
            <span className="text-[7px] pixel-text text-cyan-400/80 uppercase whitespace-nowrap">{bonus.name}</span>
            
            {/* Minimal Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-[60] w-40">
               <div className="bg-black text-[8px] p-2 rounded border border-cyan-800 shadow-xl text-cyan-400 leading-tight">
                 {bonus.description}
               </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
