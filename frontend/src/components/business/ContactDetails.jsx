import { useState } from "react";

import { cleanPhone } from "../../utils/businessMapper";
import { mapNeedsAddress } from "../../utils/googleMaps";
import Field from "./Field";

const socialFields = [
  ["instagram", "Instagram", "https://www.instagram.com/yourbusiness"],
  ["facebook", "Facebook", "https://www.facebook.com/yourbusiness"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/company/yourbusiness"]
];

const isHttps = (value) => {
  try {
    return new URL(value.trim()).protocol === "https:";
  } catch {
    return false;
  }
};

function ContactDetails({ data, onChange }) {
  // Messages appear after the client leaves a field, not while typing
  const [visited, setVisited] = useState({});

  const visit = (field) => (event) => {
    // A message appearing now would push the Save button away from the click.
    // The buttons check every field themselves.
    if (event.relatedTarget?.closest(".form-actions")) return;

    setVisited((previous) => ({ ...previous, [field]: true }));
  };

  const linkError = (field, value) =>
    visited[field] && value?.trim() && !isHttps(value)
      ? "Enter a full link that starts with https://"
      : "";

  const phoneError =
    visited.phone && !/^\+?\d{10,15}$/.test(cleanPhone(data.phone))
      ? "Enter 10 to 15 digits, for example +91 98765 43210"
      : "";

  const emailError =
    visited.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
      ? "Enter a valid email address"
      : "";

  return (
    <div className="form-grid">
      <Field label="Phone number" required error={phoneError}>
        <input
          type="tel"
          className="form-control"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          maxLength={24}
          value={data.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          onBlur={visit("phone")}
        />
      </Field>

      <Field label="Email address" required error={emailError}>
        <input
          type="email"
          className="form-control"
          placeholder="hello@yourbusiness.com"
          autoComplete="email"
          value={data.email}
          onChange={(e) => onChange("email", e.target.value)}
          onBlur={visit("email")}
        />
      </Field>

      <div className="form-wide">
        <Field
          label="Full business address"
          required={mapNeedsAddress(data.googleMapLink)}
        >
          <textarea
            className="form-control"
            rows="3"
            maxLength={500}
            value={data.address}
            onChange={(e) => onChange("address", e.target.value)}
          />
        </Field>
      </div>

      {socialFields.map(([key, label, placeholder]) => (
        <Field
          key={key}
          label={label}
          error={linkError(key, data.socialLinks[key])}
        >
          <input
            type="url"
            className="form-control"
            placeholder={placeholder}
            value={data.socialLinks[key]}
            onChange={(e) =>
              onChange("socialLinks", {
                ...data.socialLinks,
                [key]: e.target.value
              })
            }
            onBlur={visit(key)}
          />
        </Field>
      ))}

      <Field label="Other website" error={linkError("website", data.website)}>
        <input
          type="url"
          className="form-control"
          placeholder="https://www.example.com"
          value={data.website}
          onChange={(e) => onChange("website", e.target.value)}
          onBlur={visit("website")}
        />
      </Field>
    </div>
  );
}

export default ContactDetails;
