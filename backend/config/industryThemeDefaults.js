export const IT_THEME_COLORS = Object.freeze({
  primaryColor: "#5C6670",
  secondaryColor: "#F1F3F5",
  accentColor: "#AAB2BA"
});

const legacyItColors = {
  primaryColor: "#2563EB",
  secondaryColor: "#DBEAFE",
  accentColor: "#06B6D4"
};

const sameColor = (left, right) =>
  typeof left === "string" && left.toUpperCase() === right;

// Existing MongoDB records may still have the former seeded IT-blue palette.
// Normalize only that exact seed so intentional account-level design colors
// and unrelated industry themes continue to work.
export const normalizeIndustryTheme = (theme) => {
  if (
    !theme ||
    theme.industryName !== "IT & Software" ||
    !Object.entries(legacyItColors).every(([field, color]) =>
      sameColor(theme[field], color)
    )
  ) {
    return theme;
  }

  return { ...theme, ...IT_THEME_COLORS };
};