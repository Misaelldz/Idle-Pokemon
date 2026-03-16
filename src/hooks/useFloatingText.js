import { useState, useCallback, useEffect } from 'react';

export const useFloatingText = () => {
  const [floats, setFloats] = useState([]);

  const addFloat = useCallback((x, y, text) => {
    const id = Date.now() + Math.random();
    setFloats(prev => [...prev, { id, x, y, text }]);
    
    setTimeout(() => {
      setFloats(prev => prev.filter(f => f.id !== id));
    }, 1200);
  }, []);

  return { floats, addFloat };
};
