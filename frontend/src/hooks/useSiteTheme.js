import { useMemo } from "react";

import { getIndustryName } from "../utils/businessMapper";
import { buildTheme } from "../utils/theme";
import useResource from "./useResource";

// The theme of an industry as it is saved in the database, or undefined until
// it has loaded
export function useSavedTheme(industryKey) {
  const { data } = useResource(
    industryKey ? `/themes/${encodeURIComponent(industryKey)}` : null
  );

  return data?.theme;
}

// Theme of a website: the one of its industry (the built-in one until the
// saved one has loaded) with the client's own design on top.
function useSiteTheme(industryKey, design) {
  const saved = useSavedTheme(industryKey);

  // The values decide, not the object: a design that was loaded again with the
  // same values does not draw the website again
  const { primaryColor, accentColor, font, corners, bannerImageUrl } =
    design || {};

  return useMemo(
    () => industryKey
      ? buildTheme(getIndustryName(industryKey), saved, {
          primaryColor, accentColor, font, corners, bannerImageUrl
        })
      : null,
    [
      industryKey, saved, primaryColor, accentColor, font, corners,
      bannerImageUrl
    ]
  );
}

export default useSiteTheme;
