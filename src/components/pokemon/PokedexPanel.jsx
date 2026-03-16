import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { POKEMON_DATA } from '../../data/pokemon';
import { PokemonCard } from './PokemonCard';

export const PokedexPanel = () => {
  const unlockedPokemon = useGameStore(s => s.unlockedPokemon);
  const activePokemon = useGameStore(s => s.activePokemon);
  const maxActiveSlots = useGameStore(s => s.maxActiveSlots);

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-poke-darker p-4 rounded-2xl border-2 border-poke-panel shadow-lg">
        <div>
          <h2 className="pixel-text text-sm text-poke-yellow">Mis Pokémon</h2>
          <p className="text-xs text-gray-400 mt-1">Has descubierto {unlockedPokemon.length} de {POKEMON_DATA.length} especies.</p>
        </div>
        <div className="bg-poke-panel px-4 py-2 rounded-xl border border-blue-500/30">
          <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider">Slots Activos</p>
          <div className="flex items-end gap-2 mt-1">
            <span className="pixel-text text-lg text-white">{activePokemon.length}</span>
            <span className="pixel-text text-xs text-gray-500">/ {maxActiveSlots}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {POKEMON_DATA.map(pokemon => (
          <PokemonCard 
            key={pokemon.id} 
            pokemon={pokemon} 
          />
        ))}
      </div>
    </div>
  );
};
