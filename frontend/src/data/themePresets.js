import industryThemes from "./industryThemes.js";

// The industry's own colours. Choosing them removes the client's colours, so
// the website follows the industry theme again.
const ownColors = (industry, key, name) => ({
  key,
  name,
  primaryColor: industryThemes[industry].primaryColor,
  accentColor: industryThemes[industry].accentColor,
  isOwn: true
});

// Ready-made colours that suit each industry. The first one is its own look.
const themePresets = {
  Healthcare: [
    ownColors("Healthcare", "hospital-blue", "Hospital Blue"),
    { key: "calm-teal", name: "Calm Teal", primaryColor: "#0f766e", accentColor: "#f6ad6b" },
    { key: "healing-green", name: "Healing Green", primaryColor: "#2f7a3e", accentColor: "#f4c95d" },
    { key: "gentle-violet", name: "Gentle Violet", primaryColor: "#6b4bc1", accentColor: "#5ed3c0" },
    { key: "caring-rose", name: "Caring Rose", primaryColor: "#b0305f", accentColor: "#f7b5a5" },
    { key: "night-navy", name: "Night Navy", primaryColor: "#1d3b72", accentColor: "#5cc3f2" }
  ],

  "IT & Software": [
    ownColors("IT & Software", "tech-slate", "Tech Slate"),
    { key: "dusty-grey", name: "Dusty Grey", primaryColor: "#70777E", accentColor: "#C2C7CC" },
    { key: "charcoal-silver", name: "Charcoal & Silver", primaryColor: "#3E454C", accentColor: "#B8BEC4" },
    { key: "graphite-lime", name: "Graphite & Lime", primaryColor: "#374151", accentColor: "#B5E550" },
    { key: "steel-mist", name: "Steel Mist", primaryColor: "#59636C", accentColor: "#D1D5D9" },
    { key: "stone-ink", name: "Stone & Ink", primaryColor: "#656B70", accentColor: "#C7C2BA" }
  ],

  "Real Estate": [
    ownColors("Real Estate", "estate-green", "Estate Green"),
    { key: "harbour-navy", name: "Harbour Navy", primaryColor: "#1b3a5c", accentColor: "#d8ab57" },
    { key: "terracotta", name: "Terracotta", primaryColor: "#98482b", accentColor: "#eab77a" },
    { key: "burgundy", name: "Burgundy", primaryColor: "#7a1f3d", accentColor: "#e3b587" },
    { key: "slate-brass", name: "Slate & Brass", primaryColor: "#3b4450", accentColor: "#cfa93f" },
    { key: "coast-teal", name: "Coast Teal", primaryColor: "#115e67", accentColor: "#f3a683" }
  ],

  Restaurant: [
    ownColors("Restaurant", "spice-terracotta", "Spice Terracotta"),
    { key: "chilli-red", name: "Chilli Red", primaryColor: "#b3201d", accentColor: "#fbd160" },
    { key: "olive-grove", name: "Olive Grove", primaryColor: "#566619", accentColor: "#ecc15c" },
    { key: "berry-wine", name: "Berry Wine", primaryColor: "#7e1d4d", accentColor: "#f6aabb" },
    { key: "coffee-house", name: "Coffee House", primaryColor: "#74482a", accentColor: "#e6bb86" },
    { key: "sea-breeze", name: "Sea Breeze", primaryColor: "#0f5f75", accentColor: "#ffba7a" }
  ]
};

const same = (first, second) =>
  (first || "").toLowerCase() === (second || "").toLowerCase();

// The ready-made theme a design uses, or undefined for the client's own colours
export const findPreset = (industry, design) =>
  themePresets[industry].find((preset) =>
    preset.isOwn
      ? !design?.primaryColor && !design?.accentColor
      : same(preset.primaryColor, design?.primaryColor) &&
        same(preset.accentColor, design?.accentColor)
  );

// The design with the colours of a ready-made theme. Fonts, corners and the
// opening photo stay as they are.
export const withPreset = (design, preset) => {
  const next = { ...design };

  delete next.primaryColor;
  delete next.accentColor;

  return preset.isOwn
    ? next
    : {
        ...next,
        primaryColor: preset.primaryColor,
        accentColor: preset.accentColor
      };
};

export default themePresets;
