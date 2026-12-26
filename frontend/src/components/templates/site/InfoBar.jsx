import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";

import { useSite } from "./siteContext";

// The three facts most visitors come for, right under the opening screen
function InfoBar() {
  const { contact, hours } = useSite().site;

  // Two lines are enough here, so open days come before closed ones
  const openDays = [...hours].sort((first, second) =>
    (first.time === "Closed") - (second.time === "Closed")
  );

  const facts = [
    contact.address && {
      Icon: LuMapPin, label: "Visit us", text: contact.address
    },
    hours.length && {
      Icon: LuClock,
      label: "Opening hours",
      text: openDays.slice(0, 2)
        .map(({ days, time }) => `${days}: ${time}`)
        .join("\n")
    },
    contact.phone && {
      Icon: LuPhone, label: "Call us", text: contact.phone,
      url: contact.phoneUrl
    },
    contact.email && {
      Icon: LuMail, label: "Write to us", text: contact.email,
      url: contact.emailUrl
    }
  ].filter(Boolean).slice(0, 3);

  if (!facts.length) return null;

  return (
    <div className="site-info">
      <ul className="site-wrap">
        {facts.map(({ Icon, label, text, url }) => (
          <li key={label}>
            <Icon aria-hidden="true" />
            <div>
              <strong>{label}</strong>
              {url ? <a href={url}>{text}</a> : <span>{text}</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InfoBar;
