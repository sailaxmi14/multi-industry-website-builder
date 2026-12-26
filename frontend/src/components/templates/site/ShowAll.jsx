// Button under a list that starts with only its first items
function ShowAll({ onClick, children }) {
  return (
    <p className="site-show-all">
      <button type="button" className="site-button is-quiet" onClick={onClick}>
        {children}
      </button>
    </p>
  );
}

export default ShowAll;
