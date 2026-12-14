import React, { useEffect, useRef, useState } from 'react';

const FOCUS_SECONDS = 25 * 60;

const format = (total) =>
  `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;

export default function FocusTimer() {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
      setSessions((count) => count + 1);
      setSecondsLeft(FOCUS_SECONDS);
    }
  }, [secondsLeft]);

  const reset = () => {
    setRunning(false);
    setSecondsLeft(FOCUS_SECONDS);
  };

  return (
    <section className="study-card" aria-labelledby="timer-title">
      <h2 id="timer-title">Focus timer</h2>
      <p className="timer-display" aria-live="off" aria-label={`Time left ${format(secondsLeft)}`}>
        {format(secondsLeft)}
      </p>
      <div className="study-row">
        <button type="button" className="study-btn" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : 'Start'}
        </button>
        <button type="button" className="study-link" onClick={reset}>Reset</button>
      </div>
      <p className="study-muted">Completed sessions today: {sessions}</p>
    </section>
  );
}
