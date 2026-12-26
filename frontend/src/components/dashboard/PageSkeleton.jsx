// Grey shapes in the place of a page that is still loading
function PageSkeleton({ rows = 2 }) {
  return (
    <div className="page-skeleton" role="status">
      <span className="visually-hidden">Loading…</span>
      <i className="skeleton" />
      <div>
        {[1, 2, 3, 4].map((key) => <i className="skeleton" key={key} />)}
      </div>
      {Array.from({ length: rows }, (_, index) => (
        <i className="skeleton is-block" key={index} />
      ))}
    </div>
  );
}

export default PageSkeleton;
