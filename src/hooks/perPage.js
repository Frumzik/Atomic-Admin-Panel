import { useState, useEffect } from 'react';

export default function usePerPage(rowHeight = 75) {
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    const calc = () => {
      const screenHeight = window.innerHeight;
      const available = screenHeight - 200; 
      const rows = Math.max(1, Math.floor(available / rowHeight));
      setPerPage(rows);
    };

    calc(); // при монтировании
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [rowHeight]);

  return perPage;
}