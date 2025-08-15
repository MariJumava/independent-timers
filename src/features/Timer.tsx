import { useCallback, useMemo, useRef, useState } from 'react';
import { formatTime } from '../helpers/formatTime';
import './timer.css';

interface IProps {
  id: string;
  now: number;    
}

export const Timer = ({ id, now }: IProps) => {
  const [elapsedAcc, setElapsedAcc] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const startTsRef = useRef<number | null>(null);

  const displayMs = useMemo(() => {
    if (isRunning && startTsRef.current != null) {
      return elapsedAcc + (now - startTsRef.current);
    }
    return elapsedAcc;
  }, [elapsedAcc, isRunning, now]);

  const toggleTimer = useCallback(() => {
    if (!isRunning) {
      startTsRef.current = performance.now();
      setIsRunning(true);
    } else {
      const startedAt = startTsRef.current ?? performance.now();
      const inc = performance.now() - startedAt;
      setElapsedAcc((prev) => prev + inc);
      startTsRef.current = null;
      setIsRunning(false);
    }
  }, [isRunning]);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    startTsRef.current = null;
    setElapsedAcc(0);
  }, []);


  return (
    <div className='wrap'>
      <div className='timer'>
        <span className='text'>Timer #{id.slice(0, 8)}</span>
        <span className='numbers'>{formatTime(displayMs)}</span>
      </div>

      <div className='btns'>
        <button onClick={toggleTimer}>{isRunning ? 'Pause' : 'Start'}</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
};