// Red star beside the name of a field that must be filled in. The space before
// it does not break, so the star never lands alone on a new line.
function RequiredMark() {
  return (
    <>
      <span className="field-star" aria-hidden="true">{"\u00a0*"}</span>
      <span className="visually-hidden"> (required)</span>
    </>
  );
}

export default RequiredMark;
