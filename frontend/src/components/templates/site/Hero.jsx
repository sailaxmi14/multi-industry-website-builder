import { LuArrowRight } from "react-icons/lu";

import SafeImage from "../SafeImage";
import ThemeIcon from "../ThemeIcon";
import OpenStatus from "./OpenStatus";
import SectionLink from "./SectionLink";
import { useSite } from "./siteContext";

// Opening screen. Each industry arranges these same parts in its own way.
// variant: "centered" (Basic), "side" (Standard), "split" (Professional)
// or "enhanced" (Premium)
function Hero({ variant }) {
  const { site, theme } = useSite();
  const isFood = theme.layout === "food";
  const isDark = theme.darkHeroes.includes(variant);

  return (
    <section data-section="home" className={`site-hero hero-${variant}${isDark ? " is-dark" : ""}`}>
      {variant !== "split" && (
        <div className="hero-photo">
          <img src={theme.bannerImageUrl} alt="" fetchPriority="high" />
        </div>
      )}

      <div className="site-wrap hero-row">
        <div className="hero-text">
          <p className="site-eyebrow">
            <ThemeIcon theme={theme} /> {theme.heroTitle}
          </p>

          <h1 data-long={site.companyName.length > 28 || undefined}>
            {site.companyName}
          </h1>

          {site.tagline && <p className="site-tagline">{site.tagline}</p>}

          <div className="site-actions">
            <SectionLink to="contact" className="site-button">
              {theme.callToAction}
            </SectionLink>

            {site.services.length > 0 && (
              <SectionLink to="services" className="site-button is-quiet">
                Our Services <LuArrowRight aria-hidden="true" />
              </SectionLink>
            )}
          </div>
        </div>

        {variant === "split" && (
          <div className="hero-aside">
            <img
              className="hero-picture"
              src={theme.bannerImageUrl}
              alt=""
              fetchPriority="high"
            />
            {isFood && <RoundPhoto />}
            <VisitCard />
          </div>
        )}

        {variant === "enhanced" && isFood && (
          <div className="hero-aside"><RoundPhoto /></div>
        )}

        {variant === "enhanced" && <HighlightPanel />}
      </div>
    </section>
  );
}

function RoundPhoto() {
  const { theme } = useSite();

  return <SafeImage src={theme.aboutImageUrl} alt="" className="hero-dish" />;
}

// Small card on the picture: when and where to find the business
function VisitCard() {
  const { site, theme } = useSite();
  const { address, phone } = site.contact;

  if (!site.status && !address) return null;

  return (
    <div className="hero-card">
      <span className="site-icon"><ThemeIcon theme={theme} index={1} /></span>
      <div>
        {site.status ? <OpenStatus /> : <strong>Visit us</strong>}
        <span>{address || phone}</span>
      </div>
    </div>
  );
}

// Premium: a visual highlight of the first three services
function HighlightPanel() {
  const { site, theme } = useSite();

  if (!site.services.length) return null;

  return (
    <ul className="hero-panel">
      {site.services.slice(0, 3).map((service, index) => (
        <li key={index}>
          <div className="hero-panel-item">
            <span className="site-icon">
              <ThemeIcon theme={theme} index={index} service={service.title} />
            </span>
            <span className="panel-text">
              <strong>{service.title}</strong>
              <span>{service.description}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Hero;
