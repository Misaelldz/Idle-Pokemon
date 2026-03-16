import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { POKEMON_DATA } from '../../data/pokemon';

export const PokemonWalker = ({ pokemonId, index, addFloat }) => {
  const pokemon = POKEMON_DATA.find(p => p.id === pokemonId);
  const clickPokemon = useGameStore(s => s.clickPokemon);
  const pokemonLevels = useGameStore(s => s.pokemonLevels);
  const pokemonShiny = useGameStore(s => s.pokemonShiny);

  if (!pokemon) return null;

  const level = pokemonLevels[pokemonId] || 1;
  const isShiny = pokemonShiny[pokemonId];
  const isReverse = index % 2 !== 0;

  const handleClick = (e) => {
    const amount = clickPokemon(pokemonId, e.clientX, e.clientY);
    addFloat(e.clientX, e.clientY, `+${amount.toFixed(0)} 💙`);
  };

  const spriteUrl = isShiny 
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${pokemon.spriteId}.png`
    : isReverse
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${pokemon.spriteId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.spriteId}.png`;

  return (
    <div
      className={`pokemon-walker flex flex-col items-center group ${
        isReverse ? 'animate-walk-left' : 'animate-walk-right'
      }`}
      style={{
        animationDelay: `${index * 1.5}s`,
        zIndex: 10 + index
      }}
      onClick={handleClick}
    >
      <div className="relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap hidden group-hover:block z-50">
          <div className="bg-black/80 text-[6px] pixel-text text-white px-2 py-1 rounded border border-gray-600">
            {pokemon.name} Lv.{level}
          </div>
        </div>
        
        {isShiny && (
          <div className="absolute inset-0 animate-shine bg-poke-yellow rounded-full opacity-0 group-hover:opacity-20 blur-xl" />
        )}

        <img
          src={spriteUrl}
          alt={pokemon.name}
          className={`sprite w-16 h-16 drop-shadow-lg transition-transform hover:scale-110 active:scale-90 ${
            isShiny ? 'filter grayscale(0) brightness(1.2) contrast(1.1)' : ''
          }`}
        />

        {isShiny && (
          <div className="absolute -top-2 -right-2">
            <span className="shiny-badge">✨ SHINY</span>
          </div>
        )}
      </div>
    </div>
  );
};
