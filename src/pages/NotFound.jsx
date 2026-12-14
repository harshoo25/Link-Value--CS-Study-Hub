import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="route-gate" aria-labelledby="not-found-title">
      <p className="route-gate-code">404</p>
      <h1 id="not-found-title">Page not found</h1>
      <p>The page you were looking for does not exist or has moved.</p>
      <Link to="/" className="route-gate-btn">Back to home</Link>
    </section>
  );
}
