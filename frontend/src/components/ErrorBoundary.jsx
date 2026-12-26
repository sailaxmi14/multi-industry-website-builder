import { Component } from "react";
import { LuRefreshCw } from "react-icons/lu";

// Shows a message instead of a blank page when a page cannot be drawn, for
// example in a tab left open while a new version was deployed.
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="notice" role="alert">
        <LuRefreshCw aria-hidden="true" />
        <h1>This page could not be loaded</h1>
        <p>Reload the page to try again. Your saved websites are safe.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => window.location.reload()}
        >
          Reload Page
        </button>
      </main>
    );
  }
}

export default ErrorBoundary;
