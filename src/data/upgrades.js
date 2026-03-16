export const UPGRADES = [
  // RAMA 1: PASEO (aumenta amistad pasiva)
  { id: "walk_1",  name: "Paseo Matutino",   branch: "walk",  tier: 1, cost: 100,   effect: { type: "passive_mult",   value: 1.5  }, requires: [],          icon: "🌅", description: "Los Pokémon caminan más entusiasmados por las mañanas." },
  { id: "walk_2",  name: "Ruta Escénica",    branch: "walk",  tier: 2, cost: 800,   effect: { type: "passive_mult",   value: 2.0  }, requires: ["walk_1"],  icon: "🌿", description: "Una ruta más larga = más amistad acumulada." },
  { id: "walk_3",  name: "Maratón Pokémon",  branch: "walk",  tier: 3, cost: 5000,  effect: { type: "passive_mult",   value: 3.0  }, requires: ["walk_2"],  icon: "🏃", description: "¡Entrena como un maestro Pokémon!" },
  { id: "walk_4",  name: "Tour Mundial",     branch: "walk",  tier: 4, cost: 25000, effect: { type: "passive_mult",   value: 5.0  }, requires: ["walk_3"],  icon: "🌍", description: "Viajan por toda la región de Kanto." },

  // RAMA 2: COMIDA (aumenta amistad por click)
  { id: "food_1",  name: "Bayas Frescas",    branch: "food",  tier: 1, cost: 150,   effect: { type: "click_mult",     value: 2.0  }, requires: [],          icon: "🍓", description: "Las bayas frescas ponen felices a los Pokémon." },
  { id: "food_2",  name: "Poffins Caseros",  branch: "food",  tier: 2, cost: 1200,  effect: { type: "click_mult",     value: 2.5  }, requires: ["food_1"],  icon: "🧁", description: "Receta secreta del Chef Kanto." },
  { id: "food_3",  name: "Festín Royal",     branch: "food",  tier: 3, cost: 8000,  effect: { type: "click_mult",     value: 4.0  }, requires: ["food_2"],  icon: "🍖", description: "Un banquete digno de un Campeón." },
  { id: "food_4",  name: "Cocina Mítica",    branch: "food",  tier: 4, cost: 40000, effect: { type: "click_mult",     value: 8.0  }, requires: ["food_3"],  icon: "👨🍳", description: "Solo los mejores chefs pueden prepararla." },

  // RAMA 3: ENTRENAMIENTO (desbloquea slots de Pokémon activos)
  { id: "train_1", name: "2do Compañero",    branch: "train", tier: 1, cost: 200,   effect: { type: "unlock_slot",    value: 2    }, requires: [],          icon: "🎽", description: "Ahora puedes pasear 2 Pokémon a la vez." },
  { id: "train_2", name: "3er Compañero",    branch: "train", tier: 2, cost: 2000,  effect: { type: "unlock_slot",    value: 3    }, requires: ["train_1"], icon: "🥊", description: "Un equipo de 3 es más feliz." },
  { id: "train_3", name: "4to Compañero",    branch: "train", tier: 3, cost: 10000, effect: { type: "unlock_slot",    value: 4    }, requires: ["train_2"], icon: "🏆", description: "Cuatro amigos caminando juntos." },
  { id: "train_4", name: "Equipo Completo",  branch: "train", tier: 4, cost: 50000, effect: { type: "unlock_slot",    value: 6    }, requires: ["train_3"], icon: "⭐", description: "El equipo máximo de 6 Pokémon." },

  // RAMA 4: VÍNCULO (multiplicador global de todo)
  { id: "bond_1",  name: "Confianza Básica", branch: "bond",  tier: 1, cost: 500,   effect: { type: "global_mult",   value: 1.25 }, requires: [],          icon: "🤝", description: "El primer paso de una gran amistad." },
  { id: "bond_2",  name: "Amistad Profunda", branch: "bond",  tier: 2, cost: 4000,  effect: { type: "global_mult",   value: 1.5  }, requires: ["bond_1"],  icon: "💙", description: "Tu Pokémon confía plenamente en ti." },
  { id: "bond_3",  name: "Vínculo Eterno",   branch: "bond",  tier: 3, cost: 20000, effect: { type: "global_mult",   value: 2.0  }, requires: ["bond_2"],  icon: "💎", description: "Un lazo que trasciende el tiempo." },
  { id: "bond_4",  name: "Legendario Bond",  branch: "bond",  tier: 4, cost: 100000,effect: { type: "global_mult",   value: 4.0  }, requires: ["bond_3"],  icon: "🌟", description: "Solo los verdaderos Maestros Pokémon lo logran." },

  // ESPECIALES (se desbloquean por logros)
  { id: "shiny_1", name: "Detector Shiny",   branch: "special",tier:1, cost: 15000, effect: { type: "shiny_chance",  value: 0.05 }, requires: ["bond_2"],  icon: "✨", description: "1 de cada 20 Pokémon puede ser shiny (+5x amistad)." },
  { id: "auto_1",  name: "AutoClick Lv1",    branch: "special",tier:1, cost: 3000,  effect: { type: "auto_click",    value: 1    }, requires: ["food_2"],  icon: "🤖", description: "Click automático 1 vez por segundo." },
  { id: "auto_2",  name: "AutoClick Lv2",    branch: "special",tier:2, cost: 20000, effect: { type: "auto_click",    value: 3    }, requires: ["auto_1"],  icon: "⚡", description: "Click automático 3 veces por segundo." },
  { id: "evo_boost","name":"Evo Acelerada",  branch: "special",tier:1, cost: 5000,  effect: { type: "evo_speed",     value: 0.5  }, requires: ["train_2"], icon: "🔄", description: "Los Pokémon necesitan 50% menos XP para evolucionar." },
];
