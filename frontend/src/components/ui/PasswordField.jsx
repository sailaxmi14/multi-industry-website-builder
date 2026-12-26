import { useId, useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

// Password input with a button that shows what was typed
function PasswordField({ label, hint, error, children, ...input }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const message = error || hint;

  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label className="field-label" htmlFor={id}>{label}</label>
      <span className="password-field">
        <input
          {...input}
          id={id}
          type={visible ? "text" : "password"}
          className="form-control"
          aria-describedby={message ? `${id}-note` : undefined}
        />
        <button
          type="button"
          aria-label={visible ? "Hide characters" : "Show characters"}
          aria-pressed={visible}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <LuEyeOff aria-hidden="true" /> : <LuEye aria-hidden="true" />}
        </button>
      </span>
      {message && (
        <span className={error ? "field-error" : "field-hint"} id={`${id}-note`}>
          {message}
        </span>
      )}
      {children}
    </div>
  );
}

export default PasswordField;
