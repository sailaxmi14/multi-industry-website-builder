import { LuArrowRight } from "react-icons/lu";

import SafeImage from "../SafeImage";
import Section from "./Section";
import SectionLink from "./SectionLink";
import { useSite } from "./siteContext";

function About() {
  const { site, theme } = useSite();

  if (!site.about) return null;

  return (
    <Section id="about">
      <div className="site-about">
        <div className="about-photo">
          <SafeImage src={theme.aboutImageUrl} alt="" />
        </div>

        <div>
          <h2>About {site.companyName}</h2>

          <div className="site-prose">
            {site.about.split(/\n+/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <SectionLink to="contact" className="site-more">
            Get in touch <LuArrowRight aria-hidden="true" />
          </SectionLink>
        </div>
      </div>
    </Section>
  );
}

export default About;
