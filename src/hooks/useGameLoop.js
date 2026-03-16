import { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

export const useGameLoop = () => {
  const gameTick = useGameStore(s => s.gameTick);

  useEffect(() => {
    const interval = setInterval(() => {
      gameTick();
    }, 1000);

    return () => clearInterval(interval);
  }, [gameTick]);
};
