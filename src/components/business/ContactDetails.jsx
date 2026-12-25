
function getGoogleMapsEmbedUrl(mapLink, address) {
  const location = mapLink?.trim() || address?.trim();

  if (!location) return "";

  // Already an embedded Google Maps URL
  if (
    location.includes("google.com/maps/embed") ||
    location.includes("output=embed")
  ) {
    return location;
  }

  // Shortened Google Maps links cannot reliably be embedded directly.
  if (
    location.includes("maps.app.goo.gl") ||
    location.includes("goo.gl/maps")
  ) {
    return "";
  }

  let searchLocation = location;

  // Extract a searchable location from a standard Google Maps URL.
  if (
    location.includes("google.com/maps") ||
    location.includes("maps.google.com")
  ) {
    try {
      const url = new URL(location);

      searchLocation =
        url.searchParams.get("q") ||
        url.searchParams.get("query") ||
        url.searchParams.get("destination") ||
        "";

      // Extract coordinates if available.
      if (!searchLocation) {
        const coordinates = location.match(
          /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/
        );

        if (coordinates) {
          searchLocation = `${coordinates[1]},${coordinates[2]}`;
        }
      }

      // Extract a place name from /place/ URLs.
      if (!searchLocation) {
        const placeMatch = url.pathname.match(/\/place\/([^/]+)/);

        if (placeMatch) {
          searchLocation = decodeURIComponent(
            placeMatch[1].replace(/\+/g, " ")
          );
        }
      }
    } catch (error) {
      searchLocation = location;
    }
  }

  if (!searchLocation) return "";

  return `https://www.google.com/maps?q=${encodeURIComponent(
    searchLocation
  )}&output=embed`;
}

function ContactDetails({ data, onChange }) {
  const updateSocialLink = (field, value) => {
    onChange("socialLinks", {
      ...data.socialLinks,
      [field]: value
    });
  };

  const mapUrl = getGoogleMapsEmbedUrl(
    data.googleMapLink,
    data.address
  );

  const hasShortLink =
    data.googleMapLink?.includes("maps.app.goo.gl") ||
    data.googleMapLink?.includes("goo.gl/maps");

  return (
    <div className="contact-details-section">

      <h4 className="mb-3">
        Business Contact Information
      </h4>

      <p className="text-muted">
        Provide contact information so customers can reach your business.
      </p>

      <div className="row g-3">

        {/* Phone */}
        <div className="col-md-6">
          <label className="form-label">
            Phone Number *
          </label>

          <input
            type="tel"
            className="form-control"
            placeholder="Enter phone number"
            value={data.phone}
            onChange={(e) =>
              onChange("phone", e.target.value)
            }
          />
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label className="form-label">
            Email Address *
          </label>

          <input
            type="email"
            className="form-control"
            placeholder="Enter business email"
            value={data.email}
            onChange={(e) =>
              onChange("email", e.target.value)
            }
          />
        </div>

        {/* Address */}
        <div className="col-12">
          <label className="form-label">
            Business Address *
          </label>

          <textarea
            className="form-control"
            rows="3"
            placeholder="Enter complete business address"
            value={data.address}
            onChange={(e) =>
              onChange("address", e.target.value)
            }
          />
        </div>

        {/* Website */}
        <div className="col-12">
          <label className="form-label">
            Website URL
          </label>

          <input
            type="url"
            className="form-control"
            placeholder="https://www.example.com"
            value={data.website}
            onChange={(e) =>
              onChange("website", e.target.value)
            }
          />
        </div>

        {/* Google Maps Link */}
        <div className="col-12">
          <label className="form-label">
            Google Maps Link
          </label>

          <input
            type="url"
            className="form-control"
            placeholder="Paste your Google Maps location link"
            value={data.googleMapLink}
            onChange={(e) =>
              onChange("googleMapLink", e.target.value)
            }
          />

          <small className="text-muted">
            Paste a Google Maps link or enter your business
            address above to display the location.
          </small>
        </div>

        {/* Google Maps Preview */}
        <div className="col-12 mt-4">
          <h5 className="mb-3">
            <i className="bi bi-geo-alt-fill me-2"></i>
            Live Google Maps Preview
          </h5>

          {mapUrl ? (
            <div
              className="border rounded overflow-hidden"
              style={{ width: "100%" }}
            >
              <iframe
                title="Business Location Map"
                src={mapUrl}
                width="100%"
                height="350"
                style={{
                  border: 0,
                  display: "block"
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div
              className="border rounded p-4 text-center bg-light"
            >
              <p className="mb-2">
                <strong>
                  <i className="bi bi-geo-alt me-2"></i>
                  Map Preview
                </strong>
              </p>

              {hasShortLink ? (
                <p className="text-muted mb-0">
                  Shortened Google Maps links cannot be
                  embedded directly. Please enter your
                  business address or use a Google Maps
                  Embed link.
                </p>
              ) : (
                <p className="text-muted mb-0">
                  Enter your business address or Google Maps
                  link to see the location preview here.
                </p>
              )}
            </div>
          )}
        </div>

      </div>

      <hr className="my-4" />

      {/* Social Media */}
      <h5 className="mb-3">
        Social Media Links
      </h5>

      <div className="mb-3">
        <label className="form-label">
          Instagram
        </label>

        <input
          type="url"
          className="form-control"
          placeholder="https://www.instagram.com/yourbusiness"
          value={data.socialLinks.instagram}
          onChange={(e) =>
            updateSocialLink("instagram", e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Facebook
        </label>

        <input
          type="url"
          className="form-control"
          placeholder="https://www.facebook.com/yourbusiness"
          value={data.socialLinks.facebook}
          onChange={(e) =>
            updateSocialLink("facebook", e.target.value)
          }
        />
      </div>

      <div className="mb-3">
        <label className="form-label">
          LinkedIn
        </label>

        <input
          type="url"
          className="form-control"
          placeholder="https://www.linkedin.com/company/yourbusiness"
          value={data.socialLinks.linkedin}
          onChange={(e) =>
            updateSocialLink("linkedin", e.target.value)
          }
        />
      </div>

    </div>
  );
}

export default ContactDetails;
