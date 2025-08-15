import { useEffect, useRef, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Timer } from './features/Timer';
import './App.css';

export const App = () => {
  const [timers, setTimers] = useState<string[]>([]);
  const [now, setNow] = useState<number>(() => performance.now());

  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(performance.now());

  useEffect(() => {
    const loop = (t: number) => {
      if (t - lastRef.current >= 100) {
        lastRef.current = t;
        setNow(t);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);


  const addTimer = () => {
    setTimers((prev) => [...prev, uuidv4()]);
  };

  const removeTimer = () => {
    setTimers((prev) => prev.slice(0, -1));
  };

  return (
    <div className='app'>
      <h1>Independent Timers</h1>
      <div className='wrapper'>
        <button className='btn' onClick={addTimer}>Add Timer</button>
        <button className='btn' onClick={removeTimer} disabled={timers.length === 0}>
          Remove
        </button>
      </div>

      {timers.map((id) => (
        <Timer
          key={id}
          id={id}
          now={now}
        />
      ))}

      {timers.length === 0 && <p>No timers yet. Click “Add Timer”</p>}
    </div>
  );
};

