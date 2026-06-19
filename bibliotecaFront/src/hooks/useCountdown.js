import { useEffect, useRef, useState } from 'react';

export default function useCountdown(deadline, onDone) {
  const [ms, setMs] = useState(() => Math.max(new Date(deadline).getTime() - Date.now(), 0));
  const firedRef = useRef(false);

  useEffect(() => {
    firedRef.current = false;
    const timer = setInterval(() => {
      const next = Math.max(new Date(deadline).getTime() - Date.now(), 0);
      setMs(next);
      if (next === 0 && !firedRef.current) {
        firedRef.current = true;
        onDone?.();
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline, onDone]);

  const minutes = Math.floor(ms / 60000).toString().padStart(2, '0');
  const seconds = Math.floor((ms % 60000) / 1000).toString().padStart(2, '0');
  return { ms, label: `${minutes}:${seconds}` };
}