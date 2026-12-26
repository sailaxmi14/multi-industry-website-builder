// Wording, fonts and photos for each industry. Colours, icons, banner and
// layout come from the backend theme (GET /api/themes/:industry); the values
// here are the fallback when a field is missing.
const industryThemes = {
  Healthcare: {
    name: "Healthcare",
    label: "Hospital / Healthcare",
    primaryColor: "#1976D2",
    accentColor: "#009688",
    textColor: "#22313f",
    fontFamily: "Arial, sans-serif",
    bodyFont: "'Nunito Sans'",
    headingFont: "'Nunito Sans', Arial, sans-serif",
    bannerImageUrl: "/images/themes/healthcare.jpg",
    aboutImageUrl: "/images/themes/healthcare-about.webp",
    icons: ["FaHospital", "FaHeartbeat", "FaStethoscope", "FaUserMd"],
    layout: "medical",
    heroTitle: "Your Health, Our Priority",
    callToAction: "Contact Us",
    servicesTitle: "Our Medical Services",
    servicesText: "Not sure which one you need? Call or email us and we will guide you.",
    portfolioTitle: "Our Work & Milestones",
    reviewsTitle: "What Our Patients Say",
    faqTitle: "Good to Know Before You Visit",
    contactText: "Call, email or visit us for more information."
  },

  "IT & Software": {
    name: "IT & Software",
    label: "IT & Software",
    primaryColor: "#5C6670",
    accentColor: "#AAB2BA",
    textColor: "#252B31",
    fontFamily: "Arial, sans-serif",
    bodyFont: "Inter",
    headingFont: "'Space Grotesk', Arial, sans-serif",
    bannerImageUrl: "/images/themes/technology.jpg",
    aboutImageUrl: "/images/themes/technology-about.webp",
    icons: ["FaLaptopCode", "FaCode", "FaCloud", "FaDatabase"],
    layout: "technology",
    heroTitle: "Innovating the Digital Future",
    callToAction: "Start a Project",
    servicesTitle: "What We Build",
    servicesText: "Call or email us to discuss what you need.",
    portfolioTitle: "Selected Projects",
    reviewsTitle: "What Our Clients Say",
    faqTitle: "Common Questions",
    contactText: "Call or email us to discuss your plans."
  },

  "Real Estate": {
    name: "Real Estate",
    label: "Real Estate",
    primaryColor: "#166534",
    accentColor: "#F59E0B",
    textColor: "#2c2a25",
    fontFamily: "Georgia, serif",
    bodyFont: "Inter",
    headingFont: "'Playfair Display', Georgia, serif",
    bannerImageUrl: "/images/themes/real-estate.jpg",
    aboutImageUrl: "/images/themes/real-estate-about.webp",
    icons: ["FaBuilding", "FaHome", "FaKey", "FaMapMarkerAlt"],
    layout: "property",
    heroTitle: "Find Your Dream Property",
    callToAction: "Book a Visit",
    servicesTitle: "How We Help You",
    servicesText: "Choose a service and talk it through with us.",
    portfolioTitle: "Our Properties & Projects",
    reviewsTitle: "Stories From Our Clients",
    faqTitle: "Before You Ask",
    contactText: "Call or email us to discuss a property or arrange a visit."
  },

  Restaurant: {
    name: "Restaurant",
    label: "Restaurant",
    primaryColor: "#C2410C",
    accentColor: "#EAB308",
    textColor: "#3b2417",
    fontFamily: "Georgia, serif",
    bodyFont: "'Nunito Sans'",
    headingFont: "'Lora', Georgia, serif",
    bannerImageUrl: "/images/themes/restaurant.jpg",
    aboutImageUrl: "/images/themes/restaurant-about.webp",
    icons: ["FaUtensils", "FaCoffee", "FaPizzaSlice", "FaHamburger"],
    layout: "food",
    heroTitle: "Taste the Difference",
    callToAction: "Reserve a Table",
    servicesTitle: "What We Serve",
    servicesText: "Call us about a dish, a large order or a special diet.",
    portfolioTitle: "Events & Specials",
    reviewsTitle: "What Our Guests Say",
    faqTitle: "Before You Visit",
    contactText: "Call or email us to plan a table or event."
  }
};

export default industryThemes;
