import React from 'react';
import { GameHeader } from './components/layout/GameHeader';
import { TabNav } from './components/layout/TabNav';
import { FieldScene } from './components/field/FieldScene';
import { PokedexPanel } from './components/pokemon/PokedexPanel';
import { UpgradeTree } from './components/upgrades/UpgradeTree';
import { AscensionPanel } from './components/ascensions/AscensionPanel';
import { EvolutionModal } from './components/pokemon/EvolutionModal';
import { FloatingText } from './components/field/FloatingText';
import { AscensionBonusWidget } from './components/ascensions/AscensionBonus';

import { useGameLoop } from './hooks/useGameLoop';
import { useSaveGame } from './hooks/useSaveGame';
import { useFloatingText } from './hooks/useFloatingText';
import { useGameStore } from './store/useGameStore';

function App() {
  // Core game features
  useGameLoop();
  useSaveGame();
  
  const activeTab = useGameStore(s => s.activeTab);
  const pendingEvolution = useGameStore(s => s.pendingEvolution);
  const { floats, addFloat } = useFloatingText();

  return (
    <div className="min-h-screen bg-poke-dark text-white selection:bg-poke-yellow selection:text-poke-darker">
      <GameHeader />
      <TabNav />

      <main className="max-w-6xl mx-auto px-4 pb-20 overflow-x-hidden">
        {activeTab === 'field' && (
          <div className="space-y-6">
            <FieldScene addFloat={addFloat} />
            <AscensionBonusWidget />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="game-panel p-6 border-poke-panel/50 bg-poke-darker/30">
                <h3 className="pixel-text text-[10px] text-poke-yellow mb-4">¿Cómo Jugar?</h3>
                <ul className="space-y-3 text-xs text-gray-400 font-ui">
                  <li className="flex gap-2">
                    <span className="text-poke-gold">1.</span>
                    Los Pokémon caminan y generan Amistad 💙 automáticamente.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-poke-gold">2.</span>
                    Haz click en los Pokémon para ganar Amistad extra y XP.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-poke-gold">3.</span>
                    Sube de nivel para evolucionar y multiplicar tus ingresos.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-poke-gold">4.</span>
                    Compra mejoras y desbloquea más slots de equipo.
                  </li>
                </ul>
              </div>
              
              <div className="flex items-center justify-center p-8 opacity-20 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                 <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png" className="w-32 h-32 sprite animate-bounce-sm" alt="Pikachu" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pokemon' && <PokedexPanel />}
        {activeTab === 'upgrades' && <UpgradeTree />}
        {activeTab === 'ascensions' && <AscensionPanel />}
      </main>

      <FloatingText floats={floats} />
      {pendingEvolution && <EvolutionModal />}
      
      {/* Footer Info */}
      <footer className="fixed bottom-0 left-0 right-0 bg-poke-darker/80 backdrop-blur-md border-t border-poke-panel py-2 px-4 z-40 text-center">
         <p className="text-[8px] pixel-text text-gray-600 uppercase tracking-widest">
           PokéIdle v1.0 — Hecho con ❤️ para Entrenadores
         </p>
      </footer>
    </div>
  );
}

export default App;
