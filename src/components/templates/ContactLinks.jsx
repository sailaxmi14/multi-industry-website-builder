// Validate external HTTPS links
function httpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }

  try {
    const url = new URL(value.trim());

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password
    ) {
      return "";
    }

    return url.href;
  } catch {
    return "";
  }
}

function ContactLinks({ contact = {} }) {
  const phone = contact.phone?.trim() || "";

  const number = phone.replace(/[\s()-]/g, "");

  const email = contact.email?.trim() || "";

  const social = contact.socialLinks || {};

  const website =
    httpsUrl(contact.website) ||
    httpsUrl(social.website);

  const socialNames = {
    instagram: "Instagram",
    facebook: "Facebook",
    linkedin: "LinkedIn",
    twitter: "Twitter",
    youtube: "YouTube"
  };

  return (
    <div className="text-break">

      {/* Clickable Phone Number */}
      <p>
        <strong>Phone:</strong>{" "}

        {/^\+?\d{10,15}$/.test(number) ? (
          <a
            href={`tel:${number}`}
            style={{ color: "inherit" }}
          >
            {phone}
          </a>
        ) : (
          phone || "Not provided"
        )}
      </p>

      {/* Clickable Email Address */}
      <p>
        <strong>Email:</strong>{" "}

        {/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? (
          <a
            href={
              "mailto:" +
              encodeURIComponent(email)
                .replace("%40", "@")
                .replace("%2B", "+")
            }
            style={{ color: "inherit" }}
          >
            {email}
          </a>
        ) : (
          email || "Not provided"
        )}
      </p>

      {/* Business Address */}
      <p>
        <strong>Address:</strong>{" "}
        {contact.address || "Not provided"}
      </p>

      {/* Business Website */}
      {website && (
        <p>
          <strong>Website:</strong>{" "}

          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit" }}
          >
            {website}
          </a>
        </p>
      )}

      {/* Social Media Links */}
      <div className="d-flex flex-wrap gap-3">

        {Object.entries(socialNames).map(
          ([key, label]) => {
            const url = httpsUrl(social[key]);

            if (!url || url === website) {
              return null;
            }

            return (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "inherit" }}
              >
                {label}
              </a>
            );
          }
        )}

      </div>

    </div>
  );
}

export default ContactLinks;