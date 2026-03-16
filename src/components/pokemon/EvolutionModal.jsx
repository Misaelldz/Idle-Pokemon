import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { POKEMON_DATA } from '../../data/pokemon';
import { Zap, Sparkles } from 'lucide-react';

export const EvolutionModal = () => {
  const evo = useGameStore(s => s.pendingEvolution);
  const confirmEvolution = useGameStore(s => s.confirmEvolution);
  const cancelEvolution = useGameStore(s => s.cancelEvolution);
  
  const [animState, setAnimState] = useState('entering'); // entering -> flashing -> evolved

  const fromPoke = POKEMON_DATA.find(p => p.id === evo?.fromId);
  const toPoke = POKEMON_DATA.find(p => p.id === evo?.toId);

  useEffect(() => {
    if (animState === 'flashing') {
      const timer = setTimeout(() => setAnimState('evolved'), 1500);
      return () => clearTimeout(timer);
    }
  }, [animState]);

  if (!evo || !fromPoke || !toPoke) return null;

  const handleStartEvo = () => {
    setAnimState('flashing');
  };

  const handleFinish = () => {
    confirmEvolution();
    setAnimState('entering');
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-md px-4">
      <div className="max-w-md w-full text-center space-y-8 animate-fadeIn">
        <h2 className="pixel-text text-xl md:text-2xl text-poke-yellow drop-shadow-[0_0_10px_#FFD700]">
          {animState === 'evolved' ? '¡FELICIDIDADES!' : '¿EVOLUCIONAR?'}
        </h2>

        <div className="relative h-48 flex items-center justify-center">
          {animState === 'flashing' && (
            <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-70 blur-3xl" />
          )}

          {animState === 'entering' && (
             <img 
               src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${fromPoke.spriteId}.png`}
               className="sprite w-40 h-40 animate-bounce-sm"
               alt={fromPoke.name}
             />
          )}

          {animState === 'flashing' && (
             <img 
               src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${fromPoke.spriteId}.png`}
               className="sprite w-40 h-40 animate-pulse brightness-200"
               alt="evolving"
             />
          )}

          {animState === 'evolved' && (
             <div className="flex flex-col items-center">
                <Sparkles size={100} className="text-poke-gold absolute opacity-20 animate-spin" />
                <img 
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${toPoke.spriteId}.png`}
                  className="sprite w-48 h-48 animate-bounce"
                  alt={toPoke.name}
                />
             </div>
          )}
        </div>

        <div className="space-y-4">
          <p className="pixel-text text-[10px] md:text-xs text-blue-300 leading-loose">
            {animState === 'evolved' 
              ? `¡Tu ${fromPoke.name} ha evolucionado en un increíble ${toPoke.name}!`
              : `¿Estás seguro de que quieres que ${fromPoke.name} evolucione?`}
          </p>

          <div className="flex flex-col gap-3">
             {animState === 'entering' && (
               <>
                 <button onClick={handleStartEvo} className="btn-pixel bg-poke-yellow border-yellow-700 text-poke-darker py-4 text-sm animate-pulse">
                    ¡EVOLUCIONAR!
                 </button>
                 <button onClick={cancelEvolution} className="pixel-text text-[8px] text-gray-500 hover:text-white transition-colors">
                    Ahora no...
                 </button>
               </>
             )}

             {animState === 'evolved' && (
               <button onClick={handleFinish} className="btn-pixel bg-poke-green border-green-800 text-white py-4 text-sm">
                  ¡GENIAL!
               </button>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};
