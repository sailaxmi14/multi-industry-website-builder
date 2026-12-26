import industryThemes from "../data/industryThemes.js";
import { siteCorners, siteFonts } from "../data/themeOptions.js";

const WHITE = "#ffffff";
const INK = "#10182b";

// Text and quiet text on dark sections (--s-ink and --s-muted in
// assets/styles/templates/base.css)
const TEXT_ON_DARK = "#e9ecf2";
const QUIET_ON_DARK = "#c9ced9";

export const isHex = (value) =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

const toRgb = (hex) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

// Blend two colours. amount = 0 keeps the first, 1 gives the second.
const mix = (from, to, amount) => {
  const target = toRgb(to);

  return "#" + toRgb(from)
    .map((channel, index) =>
      Math.round(channel + (target[index] - channel) * amount)
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
};

const luminance = (hex) => {
  const [red, green, blue] = toRgb(hex).map((channel) => {
    const value = channel / 255;

    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

// WCAG contrast ratio between two colours (1 to 21)
export const contrast = (first, second) => {
  const [light, dark] = [luminance(first), luminance(second)]
    .sort((a, b) => b - a);

  return (light + 0.05) / (dark + 0.05);
};

const isReadable = (text, surface) => contrast(text, surface) >= 4.6;

// Move a colour step by step towards another one until it is good enough
const moveUntil = (color, goal, isGood) => {
  let result = color;

  for (let step = 0; step < 40 && !isGood(result); step++) {
    result = mix(result, goal, 0.1);
  }

  return result;
};

const textOn = (color) =>
  contrast(color, INK) >= contrast(color, WHITE) ? INK : WHITE;

// Links, prices and buttons with white text. They also have to be readable
// on the light tint of the same colour, for example the letters in a circle.
const primaryFor = (brand, page, soft) =>
  moveUntil(brand, INK, (color) =>
    isReadable(color, soft) && isReadable(color, mix(page, color, 0.09))
  );

// A very light main colour would give a grey section with weak text. The
// lightest parts decide: cards on the section, and the glow of the accent.
const darkFor = (color, accent, glow) =>
  moveUntil(color, "#000000", (dark) =>
    isReadable(QUIET_ON_DARK, mix(dark, WHITE, 0.1)) &&
    isReadable(TEXT_ON_DARK, mix(dark, accent, glow))
  );

// Buttons on dark sections: they stand out from the section, and either ink
// or white is readable on them.
const accentFor = (accent, dark) => {
  const visible = moveUntil(accent, WHITE, (color) => contrast(color, dark) >= 2);
  const text = textOn(visible);

  return moveUntil(visible, text === INK ? WHITE : INK, (color) =>
    isReadable(text, color)
  );
};

// Each industry has its own shapes, paper and shade, and its own order of
// light, tinted and dark sections and opening screens. The rest of the look is in
// assets/styles/templates/<layout>.css.
// badge, glow: how much accent is mixed into the label above the company name
// and into the light behind it
const layouts = {
  medical: {
    radius: "24px",
    page: () => WHITE,
    soft: (brand) => mix(brand, WHITE, 0.94),
    dark: (brand) => mix(brand, INK, 0.7),
    tones: { services: "soft", gallery: "soft", faq: "soft" },
    darkHeroes: []
  },
  technology: {
    radius: "6px",
    page: () => WHITE,
    soft: (brand) => mix(brand, WHITE, 0.955),
    dark: (brand) => mix(brand, "#36536f", 0.34),
    badge: 0.12,
    glow: 0.3,
    tones: { about: "soft", portfolio: "soft", faq: "soft", contact: "soft" },
    darkHeroes: []
  },
  property: {
    radius: "0px",
    page: () => WHITE,
    soft: () => "#f6f3ec",
    dark: (brand) => mix(brand, "#0a1411", 0.68),
    tones: { services: "soft", gallery: "soft", reviews: "dark", contact: "soft" },
    darkHeroes: ["split", "enhanced"]
  },
  food: {
    radius: "10px",
    page: () => "#fdf9f1",
    soft: () => "#f7eddc",
    dark: (brand) => mix(brand, "#806451", 0.38),
    tones: { services: "soft", gallery: "soft", faq: "soft" },
    darkHeroes: ["enhanced"]
  }
};

const firstHex = (...colors) => colors.find(isHex);

// Uploaded photos are https; a photo that was only just chosen is a blob
const isPhotoUrl = (value) =>
  typeof value === "string" && /^(https:\/\/|blob:)/i.test(value);

const optionOf = (options, key) =>
  typeof key === "string" && Object.hasOwn(options, key) ? options[key] : null;

// Combine the wording above, the saved industry theme and the client's own
// design, and derive every surface and text colour so that no pairing can
// become unreadable, whatever colour was picked.
//
//   saved: the industry theme from the API, or undefined
//   design: { primaryColor, accentColor, font, corners, bannerImageUrl }.
//     Everything that is missing or not valid keeps the look of the industry.
export const buildTheme = (industry, saved = {}, design = {}) => {
  const base = industryThemes[industry];

  if (!base) {
    throw new Error("Selected industry theme is unavailable.");
  }

  const brand = firstHex(
    design?.primaryColor, saved?.primaryColor, base.primaryColor
  );

  const accent = firstHex(
    design?.accentColor, saved?.accentColor, base.accentColor
  );

  const layout = Object.hasOwn(layouts, saved?.layout ?? "")
    ? saved.layout
    : base.layout;

  const {
    radius, page, soft, dark, badge = 0, glow = 0, tones, darkHeroes
  } = layouts[layout];

  const font = optionOf(siteFonts, design?.font);
  const corners = optionOf(siteCorners, design?.corners);
  const hasOwnPhoto = isPhotoUrl(design?.bannerImageUrl);

  const pageColor = page(brand);
  const softColor = soft(brand);
  const darkColor = darkFor(dark(brand), accent, glow);
  const accentColor = accentFor(accent, darkColor);
  const onAccentColor = textOn(accentColor);

  return {
    ...base,
    primaryColor: primaryFor(brand, pageColor, softColor),
    accentColor,
    onAccentColor,
    // A button moves away from its text colour when it is pointed at
    accentHoverColor: onAccentColor === INK ? WHITE : INK,
    accentOnDarkColor: moveUntil(accentColor, WHITE, (color) =>
      isReadable(color, darkColor) &&
      isReadable(color, mix(darkColor, accentColor, badge))
    ),
    pageColor,
    softColor,
    darkColor,
    mutedColor: moveUntil(mix(base.textColor, WHITE, 0.3), INK, (color) =>
      isReadable(color, softColor)
    ),
    // A crisp web font first, with the saved font behind it
    fontFamily: font?.body ||
      `${base.bodyFont}, ${saved?.fontFamily || base.fontFamily}`,
    headingFont: font?.heading || base.headingFont,
    headingWeight: font?.weight,
    headingSpacing: font?.spacing,
    bannerImageUrl: hasOwnPhoto
      ? design.bannerImageUrl
      : saved?.bannerImageUrl || base.bannerImageUrl,
    hasOwnPhoto,
    icons: saved?.icons?.length ? saved.icons : base.icons,
    layout,
    radius: corners?.radius || radius,
    corners: corners ? design.corners : undefined,
    tones,
    darkHeroes
  };
};

// How the engine had to change a picked colour: "darker", "lighter" or "" when
// nobody would see the difference
export const colorShift = (picked, used) => {
  if (!isHex(picked) || contrast(picked, used) < 1.06) return "";

  return luminance(used) < luminance(picked) ? "darker" : "lighter";
};

// Values that are undefined leave the choice to the stylesheet of the layout
export const themeVariables = (theme) => ({
  "--site-primary": theme.primaryColor,
  "--site-accent": theme.accentColor,
  "--site-on-accent": theme.onAccentColor,
  "--site-accent-hover": theme.accentHoverColor,
  "--site-accent-on-dark": theme.accentOnDarkColor,
  "--site-page": theme.pageColor,
  "--site-soft": theme.softColor,
  "--site-dark": theme.darkColor,
  "--site-text": theme.textColor,
  "--site-muted": theme.mutedColor,
  "--site-font": theme.fontFamily,
  "--site-heading": theme.headingFont,
  "--site-radius": theme.radius,
  "--heading-weight": theme.headingWeight,
  "--heading-spacing": theme.headingSpacing,
  "--hero-spacing": theme.headingSpacing
});
