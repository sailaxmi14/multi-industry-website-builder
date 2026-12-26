// The six sections of the business form and the optional extras.
// view: the part of the website the live preview moves to.
export const formSections = [
  { key: "company", name: "Company Info", view: "home" },
  { key: "founder", name: "Branding & Founder", view: "founder" },
  { key: "services", name: "Gallery, Services & Portfolio", view: "services" },
  { key: "stats", name: "Business Stats", view: "stats" },
  { key: "reviews", name: "Reviews & Google Map Link", view: "reviews" },
  { key: "contact", name: "Contact Details", view: "contact" },
  { key: "extras", name: "Extras", view: "faq", optional: true }
];

export const LAST_REQUIRED = formSections.findLastIndex(
  ({ optional }) => !optional
);
