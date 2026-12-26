import { useId } from "react";

import industryThemes from "../../data/industryThemes";
import { siteCorners, siteFonts } from "../../data/themeOptions";
import { isHex } from "../../utils/theme";
import ThemeIcon from "../templates/ThemeIcon";
import ColorField from "./ColorField";
import PhotoField from "./PhotoField";
import ThemeChoices from "./ThemeChoices";

function Part({ title, text, children }) {
  return (
    <section className="studio-part">
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </section>
  );
}

// One of several drawn choices. "" stands for the look of the industry.
function Choice({ group, value, current = "", onChange, children }) {
  return (
    <label>
      <input
        type="radio"
        className="visually-hidden"
        name={group}
        checked={value === current}
        onChange={() => onChange(value || undefined)}
      />
      {children}
    </label>
  );
}

function FontChoices({ font, industry, sample, onChange }) {
  const group = useId();

  const options = [
    ["", { name: "Original", heading: industryThemes[industry].headingFont }],
    ...Object.entries(siteFonts)
  ];

  return (
    <div className="font-choices" role="radiogroup" aria-label="Fonts">
      {options.map(([value, { name, heading, weight = 700, spacing }]) => (
        <Choice
          key={name}
          group={group}
          value={value}
          current={font}
          onChange={onChange}
        >
          <span
            className="font-sample"
            aria-hidden="true"
            style={{
              fontFamily: heading, fontWeight: weight, letterSpacing: spacing
            }}
          >
            {sample}
          </span>
          <span className="font-name">{name}</span>
        </Choice>
      ))}
    </div>
  );
}

function CornerChoices({ corners, industry, onChange }) {
  const group = useId();

  return (
    <div className="corner-choices" role="radiogroup" aria-label="Corners">
      <Choice group={group} value="" current={corners} onChange={onChange}>
        <span className="corner-drawing is-original" aria-hidden="true">
          <ThemeIcon theme={industryThemes[industry]} />
        </span>
        Original
      </Choice>

      {Object.entries(siteCorners).map(([value, { name }]) => (
        <Choice
          key={value}
          group={group}
          value={value}
          current={corners}
          onChange={onChange}
        >
          {/* A small card with a picture, a line of text and a button */}
          <span className={`corner-drawing is-${value}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          {name}
        </Choice>
      ))}
    </div>
  );
}

// The left side of the theme studio.
//   design: what is chosen now. The photo may still be a file.
//   corrections: for both colours the shift and the colour really used
//   onChange(design)
function StudioSettings({
  design, corrections, industry, savedTheme, companyName, onChange
}) {
  const set = (field) => (value) => onChange({ ...design, [field]: value });

  // The colour of the industry, until the client picks another one
  const original = (field) =>
    isHex(savedTheme?.[field]) ? savedTheme[field] : industryThemes[industry][field];

  return (
    <>
      <Part title="Ready-made themes">
        <ThemeChoices industry={industry} design={design} onChange={onChange} />
      </Part>

      <Part title="Your own colours">
        <ColorField
          label="Main colour"
          hint="Buttons, links and dark sections."
          value={design.primaryColor || original("primaryColor")}
          {...corrections.primaryColor}
          onChange={set("primaryColor")}
        />
        <ColorField
          label="Accent colour"
          hint="Highlights, and buttons on dark sections."
          value={design.accentColor || original("accentColor")}
          {...corrections.accentColor}
          onChange={set("accentColor")}
        />
      </Part>

      <Part title="Fonts">
        <FontChoices
          font={design.font}
          industry={industry}
          sample={companyName}
          onChange={set("font")}
        />
      </Part>

      <Part title="Corners" text="For cards, buttons, pictures and form fields.">
        <CornerChoices
          corners={design.corners}
          industry={industry}
          onChange={set("corners")}
        />
      </Part>

      <Part title="Opening photo" text="The large picture at the top of your website.">
        <PhotoField
          photo={design.bannerImageUrl}
          industryPhoto={
            savedTheme?.bannerImageUrl || industryThemes[industry].bannerImageUrl
          }
          onChange={set("bannerImageUrl")}
        />
      </Part>
    </>
  );
}

export default StudioSettings;
