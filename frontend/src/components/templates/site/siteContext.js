import { createContext, useContext } from "react";

// Everything the sections of one website share: its details, its theme and
// the ways to move around in it. Filled in by SiteShell.
export const SiteContext = createContext(null);

export const useSite = () => useContext(SiteContext);
