// Labelled input of the log in and sign up pages
function AuthField({ label, ...input }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input className="form-control" required {...input} />
    </label>
  );
}

export default AuthField;
