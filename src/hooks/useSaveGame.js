import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

export const useSaveGame = () => {
  const saveGame = useGameStore(s => s.saveGame);
  const loadGame = useGameStore(s => s.loadGame);

  useEffect(() => {
    loadGame();
    
    const interval = setInterval(() => {
      saveGame();
    }, 30000); // 30s auto-save

    const handleBeforeUnload = () => saveGame();
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(interval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      saveGame();
    };
  }, [saveGame, loadGame]);
};
