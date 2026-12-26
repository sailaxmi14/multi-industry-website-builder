import { useMemo, useRef } from "react";

import { readSite } from "../../../utils/siteData";
import { themeVariables } from "../../../utils/theme";
import { SiteContext } from "./siteContext";
import QuickContact from "./QuickContact";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import useReveal from "./useReveal";

import "../../../assets/styles/templates/templates.css";

const labels = {
  about: "About",
  services: "Services",
  founder: "Founder",
  portfolio: "Portfolio",
  gallery: "Gallery",
  reviews: "Reviews"
};

// Leaves out menu items whose section has nothing to show
const menuLinks = (menu, site) => {
  const hasContent = {
    about: site.about,
    services: site.services.length,
    founder: site.founder.name || site.founder.bio,
    portfolio: site.portfolio.length,
    gallery: site.gallery.length,
    reviews: site.reviews.length
  };

  return [
    ["home", "Home"],
    ...menu.filter((id) => hasContent[id]).map((id) => [id, labels[id]]),
    ["contact", "Contact"]
  ];
};

// The frame around every client website: theme, header, footer and the quick
// contact buttons. The sections inside read the details with useSite().
function SiteShell({
  business, theme, tier, menu, animated = false, children
}) {
  const root = useRef(null);
  const site = useMemo(() => readSite(business), [business]);

  useReveal(root, animated, site);

  // Scrolls inside this website, so the menu works on the live page and in
  // the preview window without changing the browser address.
  const goTo = (id) => {
    const target = root.current?.querySelector(
      `[data-section="${id}"], [data-anchor="${id}"]`
    );

    const scroll = () => target?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    });

    scroll();

    // Text changes height when the web fonts arrive, so aim once more then
    if (document.fonts?.status === "loading") document.fonts.ready.then(scroll);
  };

  return (
    <SiteContext
      value={{
        site, theme, animated, goTo,
        links: menuLinks(menu, site)
      }}
    >
      <div
        ref={root}
        className={`site site-${tier}${animated ? " is-animated" : ""}`}
        data-layout={theme.layout}
        data-corners={theme.corners}
        data-own-photo={theme.hasOwnPhoto || undefined}
        style={themeVariables(theme)}
      >
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <QuickContact />
      </div>
    </SiteContext>
  );
}

export default SiteShell;
