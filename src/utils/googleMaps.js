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