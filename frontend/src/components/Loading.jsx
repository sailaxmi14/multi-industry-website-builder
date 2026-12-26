function Loading({ label = "Loading…" }) {
  return (
    <div className="page-loading" role="status">
      <span className="spinner-border" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default Loading;
