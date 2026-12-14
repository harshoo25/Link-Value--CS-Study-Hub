import React from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const COUNTER_KEY = 'linkvalue_daily_goal';
const DAILY_TARGET = 3;

const todayKey = () => new Date().toISOString().slice(0, 10);

export default function DailyCounter() {
  const [saved, setSaved] = useLocalStorage(COUNTER_KEY, { date: todayKey(), count: 0 });
  const count = saved.date === todayKey() ? saved.count : 0;
  const percent = Math.min(100, Math.round((count / DAILY_TARGET) * 100));

  const update = (next) => setSaved({ date: todayKey(), count: Math.max(0, next) });

  return (
    <section className="study-card" aria-labelledby="counter-title">
      <h2 id="counter-title">Daily goal</h2>
      <p className="study-muted">Resources finished today: {count} of {DAILY_TARGET}</p>
      <div className="goal-bar" role="progressbar" aria-valuemin={0} aria-valuemax={DAILY_TARGET} aria-valuenow={Math.min(count, DAILY_TARGET)}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="study-row">
        <button type="button" className="study-btn" onClick={() => update(count - 1)} aria-label="Decrease count">−</button>
        <strong className="counter-value">{count}</strong>
        <button type="button" className="study-btn" onClick={() => update(count + 1)} aria-label="Increase count">+</button>
        <button type="button" className="study-link" onClick={() => update(0)}>Reset</button>
      </div>
      {count >= DAILY_TARGET && <p className="study-success">Goal reached. Nice work!</p>}
    </section>
  );
}
