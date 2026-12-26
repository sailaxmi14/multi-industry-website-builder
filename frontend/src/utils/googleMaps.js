// Accepts whatever a client is likely to paste: a Google Maps link, an embed
// link, the full <iframe> embed code, or a plain address.
export const normalizeMapInput = (value) => {
  const text = (value || "").trim();
  const iframe = text.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  const link = iframe ? iframe[1].replace(/&amp;/g, "&") : text;

  if (!link) return "";

  if (/^https?:\/\//i.test(link)) {
    return link.replace(/^http:/i, "https:");
  }

  if (/^(www\.google\.com|google\.com|maps\.google\.com|maps\.app\.goo\.gl)\//i
    .test(link)) {
    return `https://${link}`;
  }

  return `https://www.google.com/maps?q=${encodeURIComponent(link)}`;
};

export const isGoogleMapLink = (value) => {
  try {
    const url = new URL(value);

    if (
      url.protocol !== "https:" || url.username || url.password || url.port
    ) {
      return false;
    }

    if (url.hostname === "maps.google.com") return true;

    if (url.hostname === "maps.app.goo.gl") return url.pathname.length > 1;

    return ["www.google.com", "google.com"].includes(url.hostname) &&
      /^\/maps(\/|$)/.test(url.pathname);
  } catch {
    return false;
  }
};

// Short links such as maps.app.goo.gl do not say where the place is, so their
// map can only be shown from the business address.
export const mapNeedsAddress = (value) => {
  const link = normalizeMapInput(value);

  return isGoogleMapLink(link) && !getGoogleMapEmbedUrl(link);
};

export const getGoogleMapEmbedUrl = (
  googleMapLink,
  address = ""
) => {
  const link = googleMapLink?.trim() || "";
  const businessAddress = address?.trim() || "";

  const createEmbedUrl = (location) => {
    if (!location) return "";

    return `https://maps.google.com/maps?q=${encodeURIComponent(
      location
    )}&output=embed`;
  };

  if (!link) {
    return createEmbedUrl(businessAddress);
  }

  try {
    const url = new URL(link);

    const allowedHosts = [
      "www.google.com",
      "google.com",
      "maps.google.com",
      "maps.app.goo.gl"
    ];

    if (
      url.protocol !== "https:" ||
      !allowedHosts.includes(url.hostname) ||
      url.username ||
      url.password ||
      url.port
    ) {
      return "";
    }

    // Existing Google Maps embed URL
    if (
      url.hostname !== "maps.app.goo.gl" &&
      url.pathname.startsWith("/maps/embed")
    ) {
      return url.href;
    }

    // Shared Google Maps short link
    if (url.hostname === "maps.app.goo.gl") {
      return createEmbedUrl(businessAddress);
    }

    // Google Maps search URL
    const query =
      url.searchParams.get("q") ||
      url.searchParams.get("query");

    if (query) {
      return createEmbedUrl(query);
    }

    // Google Maps place URL
    const place = url.pathname.match(
      /\/maps\/place\/([^/]+)/
    );

    if (place) {
      const location = decodeURIComponent(
        place[1].replace(/\+/g, " ")
      );

      return createEmbedUrl(location);
    }

    // Google Maps coordinates
    const coordinates = url.pathname.match(
      /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/
    );

    if (coordinates) {
      return createEmbedUrl(
        `${coordinates[1]},${coordinates[2]}`
      );
    }

    return createEmbedUrl(businessAddress);

  } catch {
    return createEmbedUrl(businessAddress);
  }
};