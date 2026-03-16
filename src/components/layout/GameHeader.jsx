import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { formatNumber, formatRate } from '../../lib/utils';
import { Sparkles, Zap, Heart } from 'lucide-react';

export const GameHeader = () => {
  const friendship = useGameStore(s => s.friendship);
  const friendshipPerSec = useGameStore(s => s.friendshipPerSec);
  const globalMult = useGameStore(s => s.globalMult);
  const crystals = useGameStore(s => s.crystals);
  const ascensionCount = useGameStore(s => s.ascensionCount);

  return (
    <header className="bg-poke-darker border-b-2 border-poke-panel px-4 py-3 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-poke-yellow rounded-lg flex items-center justify-center border-2 border-poke-panel shadow-[0_4px_0_#0f3460]">
            <Zap className="text-poke-red" size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="pixel-text text-[10px] md:text-xs text-poke-yellow">PokéIdle</h1>
            {ascensionCount > 0 && (
              <p className="pixel-text text-[8px] text-poke-gold mt-1">Run #{ascensionCount + 1}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 text-poke-friend">
              <Heart size={16} fill="currentColor" className="animate-bounce" />
              <span className="pixel-text text-[10px] md:text-sm">{formatNumber(friendship)}</span>
            </div>
            <p className="text-[10px] text-gray-400 font-medium">
              {formatRate(friendshipPerSec * globalMult)}
            </p>
          </div>

          {crystals > 0 && (
            <div className="flex items-center gap-2 text-cyan-400 bg-cyan-950/30 px-3 py-1.5 rounded-lg border border-cyan-800/50">
              <Sparkles size={16} />
              <span className="pixel-text text-[10px]">{formatNumber(crystals)}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
