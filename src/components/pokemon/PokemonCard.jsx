import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { formatNumber, xpForLevel } from '../../lib/utils';
import { Zap, Heart, Lock, TrendingUp } from 'lucide-react';

export const PokemonCard = ({ pokemon }) => {
  const friendship = useGameStore(s => s.friendship);
  const unlockedPokemon = useGameStore(s => s.unlockedPokemon);
  const activePokemon = useGameStore(s => s.activePokemon);
  const pokemonLevels = useGameStore(s => s.pokemonLevels);
  const pokemonXP = useGameStore(s => s.pokemonXP);
  const pokemonShiny = useGameStore(s => s.pokemonShiny);
  const maxActiveSlots = useGameStore(s => s.maxActiveSlots);
  const passiveMult = useGameStore(s => s.passiveMult);
  const evoSpeedMult = useGameStore(s => s.evoSpeedMult);

  const unlockPokemon = useGameStore(s => s.unlockPokemon);
  const setActivePokemon = useGameStore(s => s.setActivePokemon);

  const isUnlocked = unlockedPokemon.includes(pokemon.id);
  const isActive = activePokemon.includes(pokemon.id);
  const level = pokemonLevels[pokemon.id] || 1;
  const xp = pokemonXP[pokemon.id] || 0;
  const isShiny = pokemonShiny[pokemon.id];
  const nextXP = xpForLevel(level);
  const progress = (xp / nextXP) * 100;

  const effectiveEvoLevel = Math.floor(pokemon.evolveLevel * evoSpeedMult);
  const canEvolve = pokemon.evolveLevel && level >= effectiveEvoLevel;

  const currentFriendshipRate = pokemon.baseFriendshipPerSec * (1 + (level - 1) * 0.15) * (isShiny ? 5 : 1) * passiveMult;

  if (!isUnlocked) {
    const canAfford = friendship >= pokemon.unlockCost;
    return (
      <div className="game-panel p-4 flex flex-col items-center justify-center gap-4 opacity-80 grayscale group hover:grayscale-0 hover:opacity-100 transition-all duration-300">
        <div className="relative">
          <Lock className="absolute -top-2 -right-2 text-gray-500" size={16} />
          <img 
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.spriteId}.png`} 
            alt="???"
            className="w-20 h-20 brightness-0 opacity-40 group-hover:brightness-50 transition-all"
          />
        </div>
        <div className="text-center">
          <p className="pixel-text text-[8px] text-gray-500">??? Descubrir</p>
          <button
            onClick={() => unlockPokemon(pokemon.id)}
            disabled={!canAfford}
            className={`btn-pixel mt-3 w-full border-poke-blue ${
              canAfford ? 'text-white bg-poke-blue hover:brightness-110' : 'text-gray-600 bg-gray-950/50 grayscale'
            }`}
          >
            {formatNumber(pokemon.unlockCost)} 💙
          </button>
        </div>
      </div>
    );
  }

  const handleToggleActive = () => {
    if (isActive) {
      setActivePokemon(activePokemon.filter(id => id !== pokemon.id));
    } else {
      if (activePokemon.length < maxActiveSlots) {
        setActivePokemon([...activePokemon, pokemon.id]);
      }
    }
  };

  return (
    <div className={`game-panel p-4 border-2 transition-all duration-300 ${
      isActive ? 'border-poke-green shadow-[0_0_15px_rgba(76,175,80,0.3)]' : 'border-poke-panel hover:border-poke-blue/50'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="relative">
          <img 
            src={isShiny 
              ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${pokemon.spriteId}.png`
              : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.spriteId}.png`
            } 
            alt={pokemon.name}
            className={`sprite w-20 h-20 ${isShiny ? 'filter brightness-110 contrast-110' : ''}`}
          />
          {isShiny && (
            <div className="absolute top-0 right-0">
               <span className="shiny-badge">✨</span>
            </div>
          )}
        </div>
        <div className="flex-1 ml-4 overflow-hidden">
          <div className="flex items-center justify-between group">
            <h3 className="pixel-text text-[10px] text-white truncate">{pokemon.name}</h3>
            {canEvolve && (
              <Zap className="text-poke-yellow animate-pulse shrink-0" size={12} />
            )}
          </div>
          <p className="pixel-text text-[8px] text-gray-500 mt-1 uppercase">TIPO: {pokemon.type}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="pixel-text text-[8px] text-poke-exp">Lv.{level}</span>
            <div className="flex items-center gap-1 text-poke-friend">
              <span className="pixel-text text-[8px]">{currentFriendshipRate.toFixed(1)}/s</span>
            </div>
          </div>
          {/* XP Bar */}
          <div className="progress-bar h-1.5 mt-2 rounded-full bg-gray-950 border border-gray-800 overflow-hidden">
             <div 
               className="progress-bar-inner bg-poke-exp shadow-[0_0_8px_#78C850]" 
               style={{ width: `${progress}%` }}
             />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <button
          onClick={handleToggleActive}
          disabled={!isActive && activePokemon.length >= maxActiveSlots}
          className={`btn-pixel text-[8px] ${
            isActive 
              ? 'bg-poke-red border-red-900 text-white' 
              : 'bg-poke-green border-green-900 text-white disabled:opacity-30'
          }`}
        >
          {isActive ? 'QUITAR' : 'PASAR'}
        </button>
        {canEvolve ? (
          <button
            onClick={() => {}} // Store will handle showing modal
            className="btn-pixel bg-poke-yellow border-yellow-700 text-poke-darker animate-pulse"
          >
            EVOLUCIONAR
          </button>
        ) : (
          <div className="flex items-center justify-center border-2 border-dashed border-poke-panel rounded-lg px-2">
             <span className="text-[6px] pixel-text text-gray-600">
               {pokemon.evolveLevel ? `Evo @ Lv.${effectiveEvoLevel}` : 'FINAL'}
             </span>
          </div>
        )}
      </div>
    </div>
  );
};
