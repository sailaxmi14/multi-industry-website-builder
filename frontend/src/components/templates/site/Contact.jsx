import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import OpenStatus from "./OpenStatus";
import Section from "./Section";
import SocialLinks from "./SocialLinks";
import { useSite } from "./siteContext";

// Contact details and, on Standard and above, the free Google Map.
function Contact({ showMap = false }) {
  const { site, theme } = useSite();
  const { phone, phoneUrl, email, emailUrl, address } = site.contact;

  return (
    <Section id="contact" title="Contact Us" text={theme.contactText}>
      <div className="site-contact">
        <div className="contact-details">
          {phone && (
            <div className="contact-line">
              <LuPhone aria-hidden="true" />
              <div>
                <strong>Phone</strong>
                {phoneUrl ? <a href={phoneUrl}>{phone}</a> : <span>{phone}</span>}
              </div>
            </div>
          )}

          {email && (
            <div className="contact-line">
              <LuMail aria-hidden="true" />
              <div>
                <strong>Email</strong>
                <a href={emailUrl}>{email}</a>
              </div>
            </div>
          )}

          {address && (
            <div className="contact-line">
              <LuMapPin aria-hidden="true" />
              <div>
                <strong>Address</strong>
                <span>{address}</span>
              </div>
            </div>
          )}

          {site.hours.length > 0 && (
            <div className="contact-line">
              <LuClock aria-hidden="true" />
              <div>
                <strong>Opening hours</strong>
                <dl className="contact-hours">
                  {site.hours.map(({ days, time }) => (
                    <div key={days} className={time === "Closed" ? "is-closed" : ""}>
                      <dt>{days}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
                <OpenStatus />
              </div>
            </div>
          )}

          <SocialLinks />
        </div>

      </div>

      {showMap && site.mapUrl && (
        <iframe
          className="site-map"
          title={`${site.companyName} location`}
          src={site.mapUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </Section>
  );
}

export default Contact;
