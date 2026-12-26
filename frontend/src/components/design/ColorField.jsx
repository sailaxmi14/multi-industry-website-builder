import { useId, useState } from "react";
import { LuInfo } from "react-icons/lu";

import { isHex } from "../../utils/theme";

// "#1976d2", "1976d2" and the short "#17d" are all understood
const readHex = (text) => {
  const code = text.trim().replace(/^#/, "").toLowerCase();
  const color = `#${code.length === 3 ? code.replace(/./g, "$&$&") : code}`;

  return isHex(color) ? color : "";
};

// A colour as a picker and as a code to type.
//   shift: "darker" or "lighter" when the website cannot use the exact colour,
//     and used: the colour it shows instead
function ColorField({ label, hint, value, shift, used, onChange }) {
  const id = useId();
  const color = value.toLowerCase();
  // What is being typed, for as long as the colour is not changed elsewhere
  const [typed, setTyped] = useState(null);
  const [left, setLeft] = useState(false);
  const isTyping = typed?.color === color;
  const text = isTyping ? typed.text : color;
  const hasError = isTyping && left && !readHex(text);

  const type = (next) => {
    // A short code counts when the field is left: it may still grow
    const picked = next.trim().length >= 6 ? readHex(next) : "";

    setLeft(false);
    setTyped({ text: next, color: picked || color });
    if (picked && picked !== color) onChange(picked);
  };

  const leave = () => {
    const picked = readHex(text);

    setLeft(true);
    if (!picked) return;

    // A finished code is shown the way it is saved
    setTyped(null);
    if (picked !== color) onChange(picked);
  };

  return (
    <div className={`color-field${hasError ? " has-error" : ""}`}>
      <label className="field-label" htmlFor={id}>{label}</label>

      <div className="color-field-row">
        <input
          type="color"
          aria-label={`Pick the ${label.toLowerCase()}`}
          value={color}
          onChange={(event) => onChange(event.target.value)}
        />
        <input
          id={id}
          className="form-control"
          value={text}
          maxLength={9}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={hasError || undefined}
          aria-describedby={`${id}-help`}
          onChange={(event) => type(event.target.value)}
          onBlur={leave}
        />
      </div>

      <div id={`${id}-help`}>
        {hasError
          ? <span className="field-error">Use a code like #1976d2.</span>
          : <span className="field-hint">{hint}</span>}
      </div>

      {shift && !hasError && (
        <p className="color-note" role="status">
          <LuInfo aria-hidden="true" />
          <span>
            Your website uses a {shift} tone{" "}
            <i style={{ background: used }} aria-hidden="true" /> of it, so that
            all texts stay easy to read.
          </span>
        </p>
      )}
    </div>
  );
}

export default ColorField;
