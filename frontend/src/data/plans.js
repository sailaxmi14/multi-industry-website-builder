// The four fixed tiers as described on the public pages. The checkout always
// uses the prices and features sent by the backend (GET /api/pricing).
export const plans = [
  {
    name: "Basic",
    key: "basic",
    price: 999,
    summary: "A clean one-page website with your services and contact details.",
    adds: ["Company info and about", "Services and contact", "Industry theme"]
  },
  {
    name: "Standard",
    key: "standard",
    price: 1999,
    summary: "Adds the people and numbers behind the business, and a live map.",
    adds: ["Founder profile", "Project and client numbers", "Live Google Map"]
  },
  {
    name: "Professional",
    key: "professional",
    price: 2999,
    summary: "Adds your projects, photo gallery and client reviews.",
    adds: ["Projects showcase", "Gallery and reviews"]
  },
  {
    name: "Premium",
    key: "premium",
    price: 3999,
    summary: "Everything, with a larger opening screen and smooth animations.",
    adds: ["Larger opening and animations"]
  }
];

// Website sections and the first tier that includes each one (1 = Basic)
export const capabilities = [
  ["Company Info, Logo, Tagline & About Section", 1],
  ["Services Offered & Contact Details Footer", 1],
  ["Industry-Specific Theme (Colors, Icons, Hero Style)", 1],
  ["Founder Photo & About the Founder Profile", 2],
  ["Stats Counters (Total Projects / Total Clients)", 2],
  ["Live Free Google Map Embed Preview", 2],
  ["Portfolio / Projects Showcase Section", 3],
  ["Image Gallery Grid & Client Reviews / Testimonials", 3],
  ["Enhanced Hero Layout, Visual Polish & Smooth Animations", 4]
];
