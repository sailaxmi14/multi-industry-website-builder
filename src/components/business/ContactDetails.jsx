import { useState } from "react";
import { getGoogleMapEmbedUrl } from "../../utils/googleMaps";

const socialFields = [
  [
    "instagram",
    "Instagram",
    "https://www.instagram.com/yourbusiness"
  ],
  [
    "facebook",
    "Facebook",
    "https://www.facebook.com/yourbusiness"
  ],
  [
    "linkedin",
    "LinkedIn",
    "https://www.linkedin.com/company/yourbusiness"
  ]
];

// Validate optional HTTPS URLs
function isValidUrl(value) {
  if (!value?.trim()) return true;

  try {
    const url = new URL(value.trim());

    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

// Validate supported Google Maps links
function isValidGoogleMapLink(value) {
  if (!value || !isValidUrl(value)) return false;

  try {
    const url = new URL(value.trim());

    if (url.port) return false;

    if (url.hostname === "maps.app.goo.gl") {
      return url.pathname.length > 1;
    }

    if (url.hostname === "maps.google.com") {
      return true;
    }

    return (
      ["www.google.com", "google.com"].includes(url.hostname) &&
      (
        url.pathname === "/maps" ||
        url.pathname.startsWith("/maps/")
      )
    );
  } catch {
    return false;
  }
}

export default function ContactDetails({ data, onChange }) {
  const [touched, setTouched] = useState({});

  const phone = data.phone || "";
  const email = data.email || "";
  const address = data.address || "";
  const link = (data.googleMapLink || "").trim();

  // Validate Google Maps link
  const validMapLink = isValidGoogleMapLink(link);

  // Generate map preview using common utility
  const mapUrl = validMapLink
    ? getGoogleMapEmbedUrl(link, address)
    : "";

  // Track visited input fields
  function handleBlur(field) {
    setTouched((previous) => ({
      ...previous,
      [field]: true
    }));
  }

  // Display Bootstrap validation styles
  function fieldClass(field, valid) {
    return touched[field] && !valid
      ? "form-control is-invalid"
      : "form-control";
  }

  // Generate Google Maps link using business address
  function useBusinessAddress() {
    if (!address.trim()) return;

    const url =
      "https://www.google.com/maps?q=" +
      encodeURIComponent(address.trim());

    onChange("googleMapLink", url);

    handleBlur("googleMapLink");
  }

  return (
    <div className="contact-details-section">

      <h4 className="mb-3">
        Business Contact Information
      </h4>

      <p className="text-muted">
        Provide contact information so customers can
        reach your business.
      </p>

      <div className="row g-3">

        {/* Phone Number */}
        <div className="col-md-6">

          <label
            htmlFor="businessPhone"
            className="form-label"
          >
            Phone Number
            <span className="text-danger"> *</span>
          </label>

          <input
            id="businessPhone"
            type="tel"
            required
            maxLength={16}
            className={fieldClass(
              "phone",
              /^\+?[0-9]{10,15}$/.test(phone.trim())
            )}
            placeholder="9876543210"
            value={phone}
            onChange={(e) =>
              onChange("phone", e.target.value)
            }
            onBlur={() => handleBlur("phone")}
          />

          <div className="invalid-feedback">
            Enter 10 to 15 digits, optionally starting with +.
          </div>

        </div>

        {/* Email Address */}
        <div className="col-md-6">

          <label
            htmlFor="businessEmail"
            className="form-label"
          >
            Email Address
            <span className="text-danger"> *</span>
          </label>

          <input
            id="businessEmail"
            type="email"
            required
            className={fieldClass(
              "email",
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                email.trim()
              )
            )}
            placeholder="contact@example.com"
            value={email}
            onChange={(e) =>
              onChange("email", e.target.value)
            }
            onBlur={() => handleBlur("email")}
          />

          <div className="invalid-feedback">
            Enter a valid email address.
          </div>

        </div>

        {/* Business Address */}
        <div className="col-12">

          <label
            htmlFor="businessAddress"
            className="form-label"
          >
            Business Address
            <span className="text-danger"> *</span>
          </label>

          <textarea
            id="businessAddress"
            rows={3}
            maxLength={500}
            required
            className={fieldClass(
              "address",
              address.trim()
            )}
            placeholder="Enter complete business address"
            value={address}
            onChange={(e) =>
              onChange("address", e.target.value)
            }
            onBlur={() => handleBlur("address")}
          />

          <div className="invalid-feedback">
            Business address is required.
          </div>

        </div>

        {/* Website URL */}
        <div className="col-12">

          <label
            htmlFor="businessWebsite"
            className="form-label"
          >
            Website URL
          </label>

          <input
            id="businessWebsite"
            type="url"
            className={fieldClass(
              "website",
              isValidUrl(data.website)
            )}
            placeholder="https://www.example.com"
            value={data.website || ""}
            onChange={(e) =>
              onChange("website", e.target.value)
            }
            onBlur={() => handleBlur("website")}
          />

          <div className="invalid-feedback">
            Enter a valid HTTPS website URL.
          </div>

        </div>

        {/* Google Maps Link */}
        <div className="col-12">

          <label
            htmlFor="googleMapLink"
            className="form-label"
          >
            Google Maps Link
            <span className="text-danger"> *</span>
          </label>

          <input
            id="googleMapLink"
            type="url"
            required
            className={fieldClass(
              "googleMapLink",
              validMapLink
            )}
            placeholder="Paste your Google Maps location link"
            value={data.googleMapLink || ""}
            onChange={(e) =>
              onChange("googleMapLink", e.target.value)
            }
            onBlur={() => handleBlur("googleMapLink")}
          />

          <div className="invalid-feedback">
            Enter a Google Maps link or use your
            business address.
          </div>

          <small className="text-muted d-block mt-2">
            Shortened links use your business address
            for the preview. Open the original link to
            check the exact pin.
          </small>

          <button
            type="button"
            className="btn btn-outline-primary btn-sm mt-2"
            onClick={useBusinessAddress}
            disabled={!address.trim()}
          >
            Use Business Address
          </button>

        </div>

        {/* Live Google Maps Preview */}
        <div className="col-12">

          <h5 className="mb-3">
            Live Google Maps Preview
          </h5>

          {mapUrl ? (
            <div className="card shadow-sm border-0">

              <iframe
                title="Business Location Preview"
                src={mapUrl}
                width="100%"
                height="350"
                loading="lazy"
                allowFullScreen
                style={{
                  border: 0,
                  borderRadius: "10px"
                }}
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="card-body text-center">

                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary btn-sm"
                >
                  Open in Google Maps
                </a>

              </div>

            </div>
          ) : (
            <div
              className="border rounded bg-light d-flex
              align-items-center justify-content-center"
              style={{
                minHeight: "200px"
              }}
            >

              <p className="text-muted text-center mb-0 p-3">

                {validMapLink
                  ? "Enter your business address or paste a full location link to preview the map."
                  : "Enter a valid Google Maps link or click Use Business Address."}

              </p>

            </div>
          )}

        </div>

      </div>

      <hr className="my-4" />

      {/* Social Media Links */}
      <h5 className="mb-3">
        Social Media Links
      </h5>

      {socialFields.map(([key, label, placeholder]) => (
        <div className="mb-3" key={key}>

          <label
            htmlFor={key}
            className="form-label"
          >
            {label}
          </label>

          <input
            id={key}
            type="url"
            placeholder={placeholder}
            className={fieldClass(
              key,
              isValidUrl(data.socialLinks?.[key])
            )}
            value={data.socialLinks?.[key] || ""}
            onChange={(e) =>
              onChange("socialLinks", {
                ...data.socialLinks,
                [key]: e.target.value
              })
            }
            onBlur={() => handleBlur(key)}
          />

          <div className="invalid-feedback">
            Enter a valid HTTPS URL.
          </div>

        </div>
      ))}

    </div>
  );
}