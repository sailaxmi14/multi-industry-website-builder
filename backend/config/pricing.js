// Website sections and the lowest tier that includes each one
// (1 = Basic, 2 = Standard, 3 = Professional, 4 = Premium).
const capabilities = [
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

const tiers = [
  { name: "Basic", price: 999 },
  { name: "Standard", price: 1999 },
  { name: "Professional", price: 2999 },
  { name: "Premium", price: 3999 }
];

export const pricingPlans = tiers.map((tier, index) => ({
  ...tier,
  features: capabilities
    .filter(([, lowestTier]) => lowestTier <= index + 1)
    .map(([label]) => label)
}));
