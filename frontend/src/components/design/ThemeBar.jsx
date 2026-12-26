import { LuPalette } from "react-icons/lu";

import ThemeChoices from "./ThemeChoices";

import "../../assets/styles/dashboard/design.css";

// Slim row above the templates: a ready-made theme with one click, or the
// theme studio for everything else.
//
//   industry: its name, such as "Healthcare"
//   design: the client's own look ({} keeps the look of the industry)
//   onChange(design): a ready-made theme was chosen
//   onCustomise(): open the theme studio
function ThemeBar({ industry, design, disabled = false, onChange, onCustomise }) {
  return (
    <section className="theme-bar" aria-label="Theme">
      <div>
        <p className="theme-bar-text">
          <strong>Theme</strong>
          <span>Used by all four templates</span>
        </p>

        <ThemeChoices
          industry={industry}
          design={design}
          disabled={disabled}
          onChange={onChange}
        />

        <button
          type="button"
          className="btn btn-outline-primary"
          disabled={disabled}
          onClick={onCustomise}
        >
          <LuPalette aria-hidden="true" /> Customise Theme
        </button>
      </div>
    </section>
  );
}

export default ThemeBar;
