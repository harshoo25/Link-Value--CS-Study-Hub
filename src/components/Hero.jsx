import React from 'react';
import './Hero.css';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function Hero({ onExplore }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img
          src="/hero-bg-light.jpg"
          alt=""
          className="hero-bg-img hero-bg-img--light"
          aria-hidden="true"
        />
        <img
          src="/hero-bg-light.jpg"
          alt=""
          className="hero-bg-img hero-bg-img--dark"
          aria-hidden="true"
        />
        <div className="hero-overlay"></div>
        <div className="hero-particles" aria-hidden="true">
          {Array.from({ length: 16 }, (_, index) => (
            <span className="hero-particle" key={index} />
          ))}
        </div>
        <div className="hero-shapes" aria-hidden="true">
          {['ring', 'diamond', 'sparkle', 'ring', 'diamond', 'sparkle', 'ring', 'sparkle'].map(
            (shape, index) => (
              <span className={`hero-shape hero-shape--${shape} hero-shape--${index + 1}`} key={index} />
            )
          )}
        </div>
        <div className="hero-light-elements" aria-hidden="true">
          {['orb', 'hexagon', 'square', 'orb', 'square', 'hexagon', 'orb', 'hexagon', 'square', 'orb'].map(
            (shape, index) => (
              <span className={`hero-light-object hero-light-object--${shape} hero-light-object--${index + 1}`} key={index} />
            )
          )}
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-headline-wrap">
          <span className="hero-float-pill hero-float-left" aria-hidden="true">
            Curated Resources
          </span>
          <span className="hero-float-pill hero-float-top-right" aria-hidden="true">
            Track Progress
          </span>
          <span className="hero-float-pill hero-float-right" aria-hidden="true">
            Structured
          </span>
          <span className="hero-float-pill hero-float-bottom-left" aria-hidden="true">
            Saved Locally
          </span>

          <div className="hero-kicker">
            <Sparkles size={14} />
            <span>Curate. Organize. Master.</span>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-line">
              Smarter CS Learning <span className="hero-title-muted">Starts</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-muted">with a</span>{' '}
              <span className="hero-title-accent">Simpler Study Hub</span>
            </span>
          </h1>

          <p className="hero-subtitle" id="hero-subtitle">
            Organize curated CS resources and track your progress — all in one focused workspace.
          </p>

          <div className="hero-actions">
            <button type="button" className="hero-cta" id="hero-cta" onClick={onExplore}>
              <BookOpen size={17} />
              <span>Explore Resources for Free</span>
              <ArrowRight size={17} className="cta-arrow" />
            </button>
          </div>
          <p className="hero-footnote">Built for CS learners. Saved locally in your browser.</p>
        </div>
      </div>
    </section>
  );
}
