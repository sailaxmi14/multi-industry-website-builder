import SafeImage from "../SafeImage";
import ThemeIcon from "../ThemeIcon";
import Section from "./Section";
import { useSite } from "./siteContext";

// Icon cards, a grid, a list or a menu, depending on the industry
function Services() {
  const { site, theme } = useSite();

  if (!site.services.length) return null;

  return (
    <Section
      id="services"
      title={theme.servicesTitle}
      text={theme.servicesText}
    >
      <div className="site-services" data-count={site.services.length}>
        {site.services.map((service, index) => (
          <article
            className={`service${service.image ? " has-photo" : ""}`}
            key={index}
          >
            <SafeImage
              src={service.image}
              alt=""
              className="service-photo"
              fallback={
                <span className="site-icon">
                  <ThemeIcon theme={theme} index={index} service={service.title} />
                </span>
              }
            />
            <h3>{service.title}</h3>
            <span className="service-leader" aria-hidden="true" />
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Services;
