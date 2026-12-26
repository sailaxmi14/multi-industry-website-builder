// Fills in the page title, description, tab icon and search engine details of
// a published website, using only what the client entered. Returns a function
// that puts everything back.
const weekDays = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday",
  fri: "Friday", sat: "Saturday", sun: "Sunday"
};

const businessTypes = {
  hospital: "Hospital",
  it: "ProfessionalService",
  "real-estate": "RealEstateAgent",
  restaurant: "Restaurant"
};

const describeBusiness = (website) => {
  const hours = website.openingHours || [];

  // JSON.stringify leaves out everything that is undefined
  return {
    "@context": "https://schema.org",
    "@type": businessTypes[website.industry] || "LocalBusiness",
    name: website.companyName,
    description: website.aboutCompany || website.tagline || undefined,
    url: window.location.origin + window.location.pathname,
    image: website.logoUrl || undefined,
    telephone: website.phone || undefined,
    email: website.email || undefined,
    address: website.address || undefined,
    sameAs: Object.values(website.socialLinks || {}).filter(Boolean),
    openingHoursSpecification: hours.map(({ day, open, close }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: weekDays[day],
      opens: open === close ? "00:00" : open,
      closes: open === close ? "23:59" : close
    }))
  };
};

export const applySiteHead = (website) => {
  const { companyName, tagline, logoUrl } = website;
  const description = document.querySelector('meta[name="description"]');
  const icon = document.querySelector('link[rel="icon"]');

  const before = {
    title: document.title,
    description: description?.content,
    icon: icon?.cloneNode()
  };

  document.title = tagline ? `${companyName} | ${tagline}` : companyName;

  if (description) {
    description.content = (website.aboutCompany || tagline || companyName)
      .replace(/\s+/g, " ")
      .slice(0, 160);
  }

  if (icon && logoUrl) {
    icon.removeAttribute("type");
    icon.href = logoUrl;
  }

  const details = document.createElement("script");

  details.type = "application/ld+json";
  details.textContent = JSON.stringify(describeBusiness(website));
  document.head.append(details);

  return () => {
    document.title = before.title;
    if (description) description.content = before.description;
    if (before.icon) icon.replaceWith(before.icon);
    details.remove();
  };
};
