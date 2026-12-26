import { LuArrowUp } from "react-icons/lu";

import SafeImage from "../SafeImage";
import SectionLink from "./SectionLink";
import SocialLinks from "./SocialLinks";
import { useSite } from "./siteContext";

function SiteFooter() {
  const { site, links } = useSite();
  const { phone, phoneUrl, email, emailUrl, address } = site.contact;

  return (
    <footer className="site-footer">
      <div className="site-wrap footer-main">
        <div className="footer-brand">
          <span className="site-brand">
            <SafeImage src={site.logo} alt="" className="site-logo" />
            <span>{site.companyName}</span>
          </span>
          {site.tagline && <p>{site.tagline}</p>}
          <SocialLinks />
        </div>

        <nav aria-label="Footer">
          <strong>Explore</strong>
          {links.map(([id, label]) => (
            <SectionLink key={id} to={id}>{label}</SectionLink>
          ))}
        </nav>

        <address>
          <strong>Contact details</strong>
          {phoneUrl ? <a href={phoneUrl}>{phone}</a> : <span>{phone}</span>}
          {email && <a href={emailUrl}>{email}</a>}
          {address && <span>{address}</span>}
        </address>
      </div>

      <div className="site-wrap footer-end">
        <span>
          © {new Date().getFullYear()} {site.companyName}. All rights reserved.
        </span>
        <SectionLink to="home">
          Back to top <LuArrowUp aria-hidden="true" />
        </SectionLink>
      </div>
    </footer>
  );
}

export default SiteFooter;
