import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, openAuth } = useAuth();

  if (user) return children;

  return (
    <section className="route-gate" aria-labelledby="gate-title">
      <h1 id="gate-title">Log in to open your study space</h1>
      <p>Your tasks, timer and daily goal are personal, so this page needs an account.</p>
      <button type="button" className="route-gate-btn" onClick={() => openAuth('login')}>
        Log in
      </button>
    </section>
  );
}
