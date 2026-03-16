export const ASCENSION_BONUSES = [
  { id: "asc_1",  name: "Primer Viaje",       crystalCost: 1,  bonus: { type: "global_mult", value: 2.0   }, description: "Duplica toda la producción de amistad para siempre." },
  { id: "asc_2",  name: "Explorador Kanto",   crystalCost: 3,  bonus: { type: "start_gold",  value: 500   }, description: "Empieza cada run con 500 de amistad." },
  { id: "asc_3",  name: "Coleccionista",       crystalCost: 5,  bonus: { type: "global_mult", value: 3.0   }, description: "Triplica la producción base." },
  { id: "asc_4",  name: "Maestro de Bayas",   crystalCost: 8,  bonus: { type: "click_mult",  value: 5.0   }, description: "Los clicks valen 5x más permanentemente." },
  { id: "asc_5",  name: "Domador Legendario", crystalCost: 15, bonus: { type: "global_mult", value: 5.0   }, description: "5x a todo. Solo para los verdaderos maestros." },
  { id: "asc_6",  name: "Campeón Eterno",     crystalCost: 25, bonus: { type: "unlock_all",  value: true  }, description: "Empieza con Pikachu y Eevee desbloqueados." },
  { id: "asc_7",  name: "Leyenda de Kanto",   crystalCost: 50, bonus: { type: "global_mult", value: 10.0  }, description: "x10 a producción. El poder de los legendarios." },
];

export const ASCENSION_CRYSTAL_FORMULA = (totalFriendship) =>
  Math.max(0, Math.floor(Math.sqrt(totalFriendship / 10000)));
