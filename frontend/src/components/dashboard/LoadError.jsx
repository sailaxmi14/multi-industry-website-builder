import { LuCloudOff, LuRefreshCw } from "react-icons/lu";

function LoadError({ title = "This page could not be loaded", text, onRetry }) {
  return (
    <section className="panel empty">
      <LuCloudOff className="empty-icon" aria-hidden="true" />
      <h2>{title}</h2>
      <p role="alert">{text}</p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        <LuRefreshCw aria-hidden="true" /> Try Again
      </button>
    </section>
  );
}

export default LoadError;
