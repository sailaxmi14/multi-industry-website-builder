import "../../assets/styles/templates/loading.css";

// Outline of a website while its details are on the way
function SiteLoading() {
  return (
    <div className="site-loading" role="status">
      <span className="visually-hidden">Loading website…</span>

      <div className="loading-bar">
        <i /><i /><i /><i />
      </div>

      <div className="loading-hero">
        <div><i /><i /><i /><i /></div>
        <i />
      </div>

      <div className="loading-cards">
        <i /><i /><i />
      </div>
    </div>
  );
}

export default SiteLoading;
