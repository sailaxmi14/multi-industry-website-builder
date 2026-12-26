import RequiredMark from "./RequiredMark";

// Label, input and message in one block. A field is marked with a red star or
// "(optional)"; pass optional={false} without required to show neither.
// count: [letters typed, most allowed]
function Field({
  label, required = false, optional = !required, hint, error, count, children
}) {
  return (
    <label className={`field${error ? " has-error" : ""}`}>
      <span className="field-label">
        {label}
        {required && <RequiredMark />}
        {optional && <span className="field-optional"> (optional)</span>}
      </span>
      {children}
      {error
        ? <span className="field-error">{error}</span>
        : hint && <span className="field-hint">{hint}</span>}
      {count && (
        <span className="field-count" aria-hidden="true">
          {count[0].toLocaleString("en-IN")} / {count[1].toLocaleString("en-IN")}
        </span>
      )}
    </label>
  );
}

export default Field;
