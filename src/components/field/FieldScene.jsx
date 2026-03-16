import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { PokemonWalker } from './PokemonWalker';

export const FieldScene = ({ addFloat }) => {
  const activePokemon = useGameStore(s => s.activePokemon);

  return (
    <div className="relative w-full h-64 md:h-80 bg-gradient-to-b from-[#1a1a2e] via-[#16213e] to-[#0f3460] rounded-3xl overflow-hidden shadow-2xl border-4 border-poke-panel">
      {/* Stars */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{
            top: `${Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
          }}
        />
      ))}

      {/* Mountains */}
      <div className="absolute bottom-16 left-0 right-0 h-24 opacity-30">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full fill-poke-panel">
          <path d="M0 100 L200 20 L400 80 L600 10 L800 90 L1000 30 L1000 100 Z" />
        </svg>
      </div>

      {/* Path */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#8B7355] border-t-4 border-[#6d5a42]">
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#3e3426 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
      </div>

      {/* Grass/Decoration */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-around opacity-50">
        <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🌲</span>
        <span className="text-2xl animate-bounce" style={{ animationDelay: '0.8s' }}>🌲</span>
        <span className="text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>🌲</span>
      </div>

      {/* Pokémon Walkers */}
      {activePokemon.map((id, index) => (
        <PokemonWalker 
          key={`${id}-${index}`} 
          pokemonId={id} 
          index={index} 
          addFloat={addFloat}
        />
      ))}
    </div>
  );
};
