import { create } from 'zustand';
import { POKEMON_DATA } from '../data/pokemon';
import { UPGRADES } from '../data/upgrades';
import { ASCENSION_BONUSES, ASCENSION_CRYSTAL_FORMULA } from '../data/ascensions';
import { xpForLevel } from '../lib/utils';

const initialState = {
  friendship: 0,
  totalFriendshipAllTime: 0,
  friendshipPerSec: 0,
  unlockedPokemon: [1],
  activePokemon: [1],
  pokemonLevels: { 1: 1 },
  pokemonXP: { 1: 0 },
  pokemonShiny: {},
  maxActiveSlots: 1,
  purchasedUpgrades: [],
  ascensionCount: 0,
  crystals: 0,
  purchasedAscensions: [],
  passiveMult: 1.0,
  clickMult: 1.0,
  globalMult: 1.0,
  autoClickRate: 0,
  shinyChance: 0.01,
  evoSpeedMult: 1.0,
  activeTab: "field",
  pendingEvolution: null,
};

export const useGameStore = create((set, get) => ({
  ...initialState,

  setActiveTab: (tab) => set({ activeTab: tab }),

  addFriendship: (amount) => set((state) => ({
    friendship: state.friendship + amount,
    totalFriendshipAllTime: state.totalFriendshipAllTime + amount,
  })),

  clickPokemon: (pokemonId, x, y) => {
    const state = get();
    const pokemon = POKEMON_DATA.find(p => p.id === pokemonId);
    if (!pokemon) return 0;

    const amount = pokemon.clickBonus * state.clickMult * state.globalMult;
    state.addFriendship(amount);
    state.gainXP(pokemonId, 1); // 1 XP per click
    return amount;
  },

  unlockPokemon: (pokemonId) => {
    const pokemon = POKEMON_DATA.find(p => p.id === pokemonId);
    if (!pokemon) return;
    
    set((state) => {
      if (state.friendship < pokemon.unlockCost) return state;
      if (state.unlockedPokemon.includes(pokemonId)) return state;

      return {
        friendship: state.friendship - pokemon.unlockCost,
        unlockedPokemon: [...state.unlockedPokemon, pokemonId],
        pokemonLevels: { ...state.pokemonLevels, [pokemonId]: 1 },
        pokemonXP: { ...state.pokemonXP, [pokemonId]: 0 },
      };
    });
  },

  setActivePokemon: (ids) => {
    const state = get();
    if (ids.length > state.maxActiveSlots) return;
    set({ activePokemon: ids });
    get().recalculateStats();
  },

  gainXP: (pokemonId, amount) => {
    set((state) => {
      const currentXP = (state.pokemonXP[pokemonId] || 0) + amount;
      const currentLevel = state.pokemonLevels[pokemonId] || 1;
      const nextLevelXP = xpForLevel(currentLevel);

      if (currentXP >= nextLevelXP) {
        const pokemon = POKEMON_DATA.find(p => p.id === pokemonId);
        const effectiveEvoLevel = Math.floor(pokemon.evolveLevel * state.evoSpeedMult);
        
        // Level up!
        const newState = {
          pokemonLevels: { ...state.pokemonLevels, [pokemonId]: currentLevel + 1 },
          pokemonXP: { ...state.pokemonXP, [pokemonId]: currentXP - nextLevelXP },
        };

        // Check evolution
        if (pokemon.evolveLevel && currentLevel + 1 >= effectiveEvoLevel && !state.pendingEvolution) {
          newState.pendingEvolution = {
            pokemonId,
            fromId: pokemon.id,
            toId: pokemon.evolvesTo,
          };
        }
        return newState;
      }

      return {
        pokemonXP: { ...state.pokemonXP, [pokemonId]: currentXP },
      };
    });
    get().recalculateStats();
  },

  confirmEvolution: () => {
    const state = get();
    const evo = state.pendingEvolution;
    if (!evo) return;

    set((state) => {
      const unlocked = state.unlockedPokemon.filter(id => id !== evo.fromId);
      const active = state.activePokemon.map(id => id === evo.fromId ? evo.toId : id);
      
      const newLevels = { ...state.pokemonLevels };
      const newXP = { ...state.pokemonXP };
      const newShiny = { ...state.pokemonShiny };

      newLevels[evo.toId] = newLevels[evo.fromId];
      newXP[evo.toId] = newXP[evo.fromId];
      if (newShiny[evo.fromId]) newShiny[evo.toId] = true;

      delete newLevels[evo.fromId];
      delete newXP[evo.fromId];
      delete newShiny[evo.fromId];

      // Check for shiny on evolution
      if (Math.random() < state.shinyChance) {
        newShiny[evo.toId] = true;
      }

      return {
        unlockedPokemon: [...unlocked, evo.toId],
        activePokemon: active,
        pokemonLevels: newLevels,
        pokemonXP: newXP,
        pokemonShiny: newShiny,
        pendingEvolution: null,
      };
    });
    get().recalculateStats();
  },

  cancelEvolution: () => set({ pendingEvolution: null }),

  buyUpgrade: (upgradeId) => {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return;

    set((state) => {
      if (state.friendship < upgrade.cost) return state;
      if (state.purchasedUpgrades.includes(upgradeId)) return state;

      return {
        friendship: state.friendship - upgrade.cost,
        purchasedUpgrades: [...state.purchasedUpgrades, upgradeId],
      };
    });
    get().recalculateStats();
  },

  recalculateStats: () => {
    set((state) => {
      let passiveMult = 1.0;
      let clickMult = 1.0;
      let globalMult = 1.0;
      let maxActiveSlots = 1;
      let autoClickRate = 0;
      let shinyChance = 0.01;
      let evoSpeedMult = 1.0;
      let startGold = 0;

      // From Upgrades
      state.purchasedUpgrades.forEach(id => {
        const u = UPGRADES.find(up => up.id === id);
        if (!u) return;
        if (u.effect.type === "passive_mult") passiveMult *= u.effect.value;
        if (u.effect.type === "click_mult") clickMult *= u.effect.value;
        if (u.effect.type === "global_mult") globalMult *= u.effect.value;
        if (u.effect.type === "unlock_slot") maxActiveSlots = Math.max(maxActiveSlots, u.effect.value);
        if (u.effect.type === "auto_click") autoClickRate += u.effect.value;
        if (u.effect.type === "shiny_chance") shinyChance += u.effect.value;
        if (u.effect.type === "evo_speed") evoSpeedMult *= u.effect.value;
      });

      // From Ascension Bonuses
      state.purchasedAscensions.forEach(id => {
        const b = ASCENSION_BONUSES.find(ab => ab.id === id);
        if (!b) return;
        if (b.bonus.type === "global_mult") globalMult *= b.bonus.value;
        if (b.bonus.type === "click_mult") clickMult *= b.bonus.value;
        if (b.bonus.type === "start_gold") startGold += b.bonus.value;
        if (b.bonus.type === "unlock_all") {
           // Handled in reset but could add 25 and 133 to unlocked if not there
        }
      });

      // Friendship Per Sec
      const fps = state.activePokemon.reduce((total, pokeId) => {
        const pokemon = POKEMON_DATA.find(p => p.id === pokeId);
        if (!pokemon) return total;
        const level = state.pokemonLevels[pokeId] || 1;
        const isShiny = state.pokemonShiny[pokeId] || false;
        const base = pokemon.baseFriendshipPerSec * (1 + (level - 1) * 0.15);
        const shinyBonus = isShiny ? 5.0 : 1.0;
        return total + base * shinyBonus;
      }, 0);

      return {
        passiveMult,
        clickMult,
        globalMult,
        maxActiveSlots,
        autoClickRate,
        shinyChance,
        evoSpeedMult,
        friendshipPerSec: fps * passiveMult,
      };
    });
  },

  gameTick: () => {
    const state = get();
    // 1. Passive Friendship
    state.addFriendship(state.friendshipPerSec * state.globalMult);

    // 2. Passive XP
    state.activePokemon.forEach(id => {
      state.gainXP(id, 0.1); // 0.1 XP per second
    });

    // 3. Auto Click
    if (state.autoClickRate > 0) {
      const randomPoke = state.activePokemon[Math.floor(Math.random() * state.activePokemon.length)];
      if (randomPoke) {
        // We don't have x, y for auto clicks usually
        state.clickPokemon(randomPoke, 0, 0);
      }
    }
    
    // Recalculate if needed
    state.recalculateStats();
  },

  ascend: () => {
    const state = get();
    const earned = ASCENSION_CRYSTAL_FORMULA(state.totalFriendshipAllTime);
    if (earned <= 0) return;

    set((state) => {
      const newCrystals = state.crystals + earned;
      const newAscensionCount = state.ascensionCount + 1;
      
      // Start gold bonus
      let initialFriendship = 0;
      let startUnlocked = [1];
      state.purchasedAscensions.forEach(id => {
        const b = ASCENSION_BONUSES.find(ab => ab.id === id);
        if (b?.bonus.type === "start_gold") initialFriendship += b.bonus.value;
        if (b?.bonus.type === "unlock_all") {
          if (!startUnlocked.includes(25)) startUnlocked.push(25);
          if (!startUnlocked.includes(133)) startUnlocked.push(133);
        }
      });

      return {
        ...initialState,
        friendship: initialFriendship,
        unlockedPokemon: startUnlocked,
        activePokemon: [startUnlocked[0]],
        pokemonLevels: startUnlocked.reduce((acc, id) => ({ ...acc, [id]: 1 }), {}),
        pokemonXP: startUnlocked.reduce((acc, id) => ({ ...acc, [id]: 0 }), {}),
        totalFriendshipAllTime: state.totalFriendshipAllTime,
        crystals: newCrystals,
        ascensionCount: newAscensionCount,
        purchasedAscensions: state.purchasedAscensions,
      };
    });
    get().recalculateStats();
  },

  buyAscensionBonus: (id) => {
    const bonus = ASCENSION_BONUSES.find(b => b.id === id);
    if (!bonus) return;
    set((state) => {
      if (state.crystals < bonus.crystalCost) return state;
      if (state.purchasedAscensions.includes(id)) return state;
      return {
        crystals: state.crystals - bonus.crystalCost,
        purchasedAscensions: [...state.purchasedAscensions, id],
      };
    });
    get().recalculateStats();
  },

  saveGame: () => {
    const state = get();
    localStorage.setItem('pokeidle_save', JSON.stringify({
      friendship: state.friendship,
      totalFriendshipAllTime: state.totalFriendshipAllTime,
      unlockedPokemon: state.unlockedPokemon,
      activePokemon: state.activePokemon,
      pokemonLevels: state.pokemonLevels,
      pokemonXP: state.pokemonXP,
      pokemonShiny: state.pokemonShiny,
      purchasedUpgrades: state.purchasedUpgrades,
      ascensionCount: state.ascensionCount,
      crystals: state.crystals,
      purchasedAscensions: state.purchasedAscensions,
    }));
  },

  loadGame: () => {
    const saved = localStorage.getItem('pokeidle_save');
    if (saved) {
      const data = JSON.parse(saved);
      set(data);
      get().recalculateStats();
    }
  },

  resetGame: () => {
    localStorage.removeItem('pokeidle_save');
    set(initialState);
    get().recalculateStats();
  }
}));
