import { useEffect, useId, useRef } from "react";
import { LuCheck } from "react-icons/lu";

import industryThemes from "../../data/industryThemes";
import themePresets, { findPreset, withPreset } from "../../data/themePresets";

function ThemeChoice({ group, preset, checked, disabled, onChoose }) {
  return (
    <label
      className="theme-choice"
      style={{ "--main": preset.primaryColor, "--accent": preset.accentColor }}
    >
      <input
        type="radio"
        className="visually-hidden"
        name={group}
        checked={checked}
        disabled={disabled}
        onChange={onChoose}
      />
      <span className="theme-swatch" aria-hidden="true"><LuCheck /></span>
      <span className="theme-choice-name">{preset.name}</span>
    </label>
  );
}

// The ready-made colour themes of an industry. Choosing one changes only the
// colours. Colours the client mixed are listed last, as a theme of their own.
function ThemeChoices({ industry, design, disabled = false, onChange }) {
  const group = useId();
  const list = useRef(null);
  const chosen = findPreset(industry, design);

  // In a row that scrolls sideways the chosen theme may start out of sight
  useEffect(() => {
    const label = list.current.querySelector("input:checked").parentElement;

    list.current.scrollLeft = label.offsetLeft -
      (list.current.clientWidth - label.offsetWidth) / 2;
  }, []);

  return (
    <div
      ref={list}
      className="theme-choices"
      role="radiogroup"
      aria-label="Ready-made themes"
    >
      {themePresets[industry].map((preset) => (
        <ThemeChoice
          key={preset.key}
          group={group}
          preset={preset}
          checked={preset === chosen}
          disabled={disabled}
          onChoose={() => onChange(withPreset(design, preset))}
        />
      ))}

      {!chosen && (
        <ThemeChoice
          group={group}
          preset={{
            name: "Your Colours",
            primaryColor: design.primaryColor ||
              industryThemes[industry].primaryColor,
            accentColor: design.accentColor ||
              industryThemes[industry].accentColor
          }}
          checked
          disabled={disabled}
          onChoose={() => {}}
        />
      )}
    </div>
  );
}

export default ThemeChoices;
