import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="route-gate" role="alert">
          <h1>Something went wrong</h1>
          <p>Please refresh the page. Your saved resources are kept in this browser.</p>
          <button
            type="button"
            className="route-gate-btn"
            onClick={() => window.location.assign('/')}
          >
            Go to home
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}
