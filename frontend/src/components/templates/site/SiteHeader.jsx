import { useEffect, useRef, useState } from "react";
import { LuMail, LuMenu, LuPhone, LuX } from "react-icons/lu";

import SafeImage from "../SafeImage";
import ThemeIcon from "../ThemeIcon";
import OpenStatus from "./OpenStatus";
import SectionLink from "./SectionLink";
import { useSite } from "./siteContext";

// The section in the middle of the screen, to mark it in the menu
const useCurrentSection = (header) => {
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    const root = header.current.closest(".site");

    if (root.closest(".thumbnail") || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver((changes) => {
      const shown = changes.find((change) => change.isIntersecting);

      if (shown) setCurrent(shown.target.dataset.section);
    }, { rootMargin: "-45% 0px -50% 0px" });

    root.querySelectorAll("[data-section]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [header]);

  return current;
};

function TopStrip() {
  const { site, theme } = useSite();
  const { phone, phoneUrl, email, emailUrl } = site.contact;

  return (
    <div className="site-strip">
      <div className="site-wrap">
        {site.status ? <OpenStatus /> : <span>{theme.heroTitle}</span>}

        <span className="strip-links">
          {email && (
            <a href={emailUrl} className="strip-email">
              <LuMail aria-hidden="true" /> {email}
            </a>
          )}
          {phoneUrl && (
            <a href={phoneUrl}><LuPhone aria-hidden="true" /> {phone}</a>
          )}
        </span>
      </div>
    </div>
  );
}

function SiteHeader() {
  const { site, theme, links } = useSite();
  const header = useRef(null);
  const [open, setOpen] = useState(false);
  const current = useCurrentSection(header);

  return (
    <>
      <TopStrip />

      <header ref={header} className="site-nav">
        <div className="site-wrap">
          <SectionLink to="home" className="site-brand">
            <SafeImage
              src={site.logo}
              alt=""
              className="site-logo"
              fallback={
                <span className="site-logo is-icon"><ThemeIcon theme={theme} /></span>
              }
            />
            <span>{site.companyName}</span>
          </SectionLink>

          <nav
            className={`site-links${open ? " is-open" : ""}`}
            aria-label={site.companyName}
          >
            {links.map(([id, label]) => (
              <SectionLink
                key={id}
                to={id}
                aria-current={id === current ? "true" : undefined}
                onFollow={() => setOpen(false)}
              >
                {label}
              </SectionLink>
            ))}
          </nav>

          <button
            type="button"
            className="site-menu-button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </header>
    </>
  );
}

export default SiteHeader;
