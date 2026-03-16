import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ASCENSION_BONUSES, ASCENSION_CRYSTAL_FORMULA } from '../../data/ascensions';
import { formatNumber } from '../../lib/utils';
import { Zap, Sparkles, TrendingUp, RotateCcw, ShieldAlert } from 'lucide-react';

export const AscensionPanel = () => {
  const totalFriendship = useGameStore(s => s.totalFriendshipAllTime);
  const crystals = useGameStore(s => s.crystals);
  const purchasedAscensions = useGameStore(s => s.purchasedAscensions);
  const ascend = useGameStore(s => s.ascend);
  const buyAscensionBonus = useGameStore(s => s.buyAscensionBonus);

  const [showConfirm, setShowConfirm] = useState(false);

  const earnedCrystals = ASCENSION_CRYSTAL_FORMULA(totalFriendship);
  const canAscend = earnedCrystals > 0;

  const handleAscend = () => {
    ascend();
    setShowConfirm(false);
  };

  return (
    <div className="animate-fadeIn space-y-8 pb-20">
      {/* Overview Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-poke-darker to-indigo-950 p-6 md:p-10 rounded-3xl border-2 border-poke-panel shadow-2xl">
        <Sparkles className="absolute top-4 right-4 text-poke-gold opacity-20 animate-spin" size={120} />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="pixel-text text-xl text-poke-gold drop-shadow-[0_4px_0_#0f3460]">ALTAR DE ASCENSIÓN</h2>
            <div className="space-y-1">
              <p className="text-gray-400 text-sm">Sacrifica tu progreso actual para alcanzar un poder mayor.</p>
              <p className="text-poke-friend pixel-text text-[10px]">Amistad Total: {formatNumber(totalFriendship)} 💙</p>
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-poke-gold/30 text-center space-y-4">
             <div>
               <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Ganarás al Ascender</p>
               <div className="flex items-center justify-center gap-3 text-poke-gold">
                  <Sparkles size={24} />
                  <span className="pixel-text text-3xl">+{earnedCrystals}</span>
                  <span className="pixel-text text-sm">💎</span>
               </div>
             </div>
             <button
               onClick={() => setShowConfirm(true)}
               disabled={!canAscend}
               className={`btn-pixel py-4 px-8 text-[10px] w-full ${
                 canAscend ? 'bg-poke-gold border-yellow-800 text-poke-darker animate-shine' : 'bg-gray-800 border-gray-900 text-gray-600 grayscale'
               }`}
             >
               ¡ASCENDER AHORA!
             </button>
          </div>
        </div>
      </div>

      {/* Persistence Info Card */}
      <div className="bg-poke-red/5 p-4 rounded-xl border border-poke-red/20 flex items-start gap-3">
        <ShieldAlert className="text-poke-red shrink-0" size={20} />
        <p className="text-[10px] text-poke-red/80 font-medium">
          AVISO: Al ascender, reinicias tus Pokémon, niveles y Friendship, pero conservas tus cristales y los bonuses permanentes comprados.
        </p>
      </div>

      {/* Bonus Shop Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="pixel-text text-sm text-cyan-400">Bonuses de Run Permanente</h3>
          <div className="bg-cyan-950/50 px-4 py-2 rounded-xl border border-cyan-800 flex items-center gap-2">
            <Sparkles size={16} className="text-poke-gold" />
            <span className="pixel-text text-xs text-white">{formatNumber(crystals)} 💎</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ASCENSION_BONUSES.map(bonus => {
            const isBought = purchasedAscensions.includes(bonus.id);
            const canAfford = crystals >= bonus.crystalCost;

            return (
              <div key={bonus.id} className={`game-panel p-5 border-2 transition-all ${
                isBought ? 'border-poke-green bg-green-950/10' : 'border-poke-panel hover:border-cyan-800'
              }`}>
                <div className="flex items-start justify-between gap-4">
                   <div className="space-y-2">
                     <p className={`pixel-text text-[10px] ${isBought ? 'text-poke-green' : 'text-cyan-400'}`}>{bonus.name}</p>
                     <p className="text-xs text-gray-400 font-ui leading-relaxed">{bonus.description}</p>
                   </div>
                   <div className="shrink-0 flex flex-col items-end gap-3">
                      <div className="w-10 h-10 rounded-xl bg-poke-dark flex items-center justify-center border-2 border-poke-panel text-poke-gold">
                        <TrendingUp size={20} />
                      </div>
                      <button
                        onClick={() => buyAscensionBonus(bonus.id)}
                        disabled={isBought || !canAfford}
                        className={`btn-pixel text-[8px] px-3 py-2 ${
                          isBought ? 'bg-poke-green text-white cursor-default' :
                          canAfford ? 'bg-cyan-600 border-cyan-800 text-white' : 'bg-gray-800 text-gray-600 grayscale'
                        }`}
                      >
                        {isBought ? '✓ ACTIVO' : `${bonus.crystalCost} 💎`}
                      </button>
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-poke-darker border-4 border-poke-red p-8 rounded-3xl max-w-sm w-full text-center space-y-6 shadow-[0_0_50px_rgba(204,0,0,0.3)]">
            <RotateCcw size={48} className="text-poke-red mx-auto animate-spin-slow" />
            <h3 className="pixel-text text-sm text-white">¿REINICIAR TODO?</h3>
            <p className="text-xs text-gray-400 leading-loose">
              Perderás tus Pokémon desbloqueados y tu amistad actual para obtener {earnedCrystals} Cristales. 
              Este paso no se puede deshacer.
            </p>
            <div className="flex flex-col gap-3 pt-4">
              <button onClick={handleAscend} className="btn-pixel bg-poke-red text-white py-4 hover:brightness-125">
                SÍ, ASCENDER
              </button>
              <button onClick={() => setShowConfirm(false)} className="pixel-text text-[8px] text-gray-500 hover:text-white">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
