
const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    price: 999,
    description: "A simple website for your business.",
    features: [
      "Company Information",
      "Company Logo",
      "Tagline and About Section",
      "Services Offered",
      "Contact Details",
      "Industry-Specific Theme"
    ],
    limitations: [
      "No Founder Profile",
      "No Statistics Counters",
      "No Google Map",
      "No Portfolio Showcase",
      "No Image Gallery",
      "No Customer Reviews"
    ]
  },

  {
    id: "standard",
    name: "Standard",
    price: 1999,
    description: "A professional website with additional business details.",
    features: [
      "Everything in Basic",
      "Founder Photo and Profile",
      "Statistics Counters",
      "Live Google Map Embed"
    ],
    limitations: [
      "No Portfolio Showcase",
      "No Image Gallery",
      "No Customer Reviews"
    ]
  },

  {
    id: "professional",
    name: "Professional",
    price: 2999,
    description: "Showcase your projects and customer feedback.",
    features: [
      "Everything in Standard",
      "Portfolio and Projects Showcase",
      "Image Gallery Grid",
      "Customer Reviews and Testimonials"
    ],
    limitations: [
      "No Enhanced Hero Layout",
      "No Premium Animations"
    ]
  },

  {
    id: "premium",
    name: "Premium",
    price: 3999,
    description: "A complete website with enhanced visual presentation.",
    features: [
      "Everything in Professional",
      "Enhanced Hero Layout",
      "Advanced Visual Polish",
      "Smooth Animations"
    ],
    limitations: []
  }
];

export default pricingPlans;
