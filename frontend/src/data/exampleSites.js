// One made-up business per industry. The public pages draw the real templates
// with these details, so visitors can see all 16 designs before signing up.
const image = (industry, number) =>
  `/images/examples/${industry}-${number}.webp`;

const everyDay = (days, open, close) =>
  days.split(" ").map((day) => ({ day, open, close }));

// Builds the same shape that the business form uses
const createExample = ({
  key, slug, company, founder, services, portfolio, stats, reviews, contact,
  openingHours, faqs
}) => ({
  key,
  slug,

  business: {
    companyInfo: company,

    brandingFounder: {
      logo: `/images/examples/logo-${key}.svg`,
      founderPhoto: `/images/examples/founder-${key}.svg`,
      founderName: founder.name,
      founderDesignation: founder.role,
      founderBio: founder.bio
    },

    servicesPortfolio: {
      services: services.map(([name, description], index) => ({
        id: `service-${index}`, name, description
      })),
      portfolio: portfolio.map(([name, description], index) => ({
        id: `project-${index}`, name, description,
        imageUrl: image(key, index + 1)
      })),
      gallery: [1, 2, 3, 4, 5, 6].map((number) => ({
        id: `photo-${number}`, url: image(key, number)
      }))
    },

    businessStats: { totalProjects: stats[0], totalClients: stats[1] },

    reviewsTestimonials: {
      reviews: reviews.map(([customerName, rating, reviewText], index) => ({
        id: `review-${index}`, customerName, rating, reviewText
      }))
    },

    contactDetails: {
      phone: contact.phone,
      email: contact.email,
      address: contact.address,
      website: "",
      googleMapLink: `https://www.google.com/maps?q=${encodeURIComponent(contact.map)}`,
      socialLinks: {
        instagram: "https://www.instagram.com/example",
        facebook: "https://www.facebook.com/example",
        linkedin: "https://www.linkedin.com/company/example"
      }
    },

    extras: {
      whatsapp: contact.phone,
      openingHours,
      faqs: faqs.map(([question, answer], index) => ({
        id: `faq-${index}`, question, answer
      }))
    }
  }
});

const exampleSites = {
  Healthcare: createExample({
    key: "hospital",
    slug: "apex-hospital",

    company: {
      companyName: "Apex Hospital",
      industry: "Healthcare",
      tagline: "Expert care for your family, any hour of the day",
      aboutCompany:
        "Apex Hospital has cared for families across Bengaluru since 2009. Emergency doctors, a modern diagnostics lab and 18 specialist departments work under one roof, so you are seen quickly and treated by people who know your history.\n\nWe explain every test and every cost before it happens, and a care coordinator stays with you from admission until you are home."
    },

    founder: {
      name: "Dr. Meera Nair",
      role: "Founder & Chief Cardiologist",
      bio:
        "Meera spent 14 years as a cardiologist in public hospitals before opening Apex with 30 beds and one rule: no patient waits without knowing why. She still runs the Tuesday heart clinic herself."
    },

    services: [
      ["Emergency & Trauma", "Emergency doctors, an ambulance and an operating theatre ready at every hour."],
      ["Cardiology", "Heart check-ups, angiography and long-term care from one team of specialists."],
      ["Diagnostics & Imaging", "MRI, CT, ultrasound and blood tests, with most reports ready the same day."],
      ["Mother & Child", "Pregnancy care, delivery suites and a newborn unit with round-the-clock nurses."],
      ["Orthopaedics", "Joint replacement, sports injuries and physiotherapy planned around your recovery."],
      ["Preventive Health", "Yearly check-up plans that catch problems while they are still small."]
    ],

    portfolio: [
      ["Advanced Surgery Wing", "Four new operating theatres with imaging in the room, opened to patients in 2024."],
      ["City Heart Camp", "Free heart screening for 2,000 residents across eleven neighbourhoods."],
      ["Private Recovery Suites", "Forty quiet rooms with space for a family member to stay overnight."]
    ],

    stats: [184, 52600],

    reviews: [
      ["Kiran P.", 5, "My father was in surgery within an hour of arriving. The team called us with an update at every step."],
      ["Sana M.", 5, "Clear advice, short waiting time and very clean rooms. We now bring the whole family here."],
      ["Rahul D.", 4, "Reports came the same evening and the doctor explained them in plain words."]
    ],

    contact: {
      phone: "+91 80 4000 1200",
      email: "care@apexhospital.example",
      address: "12 MG Road, Ashok Nagar, Bengaluru 560001",
      map: "MG Road, Bengaluru"
    },

    openingHours: everyDay("mon tue wed thu fri sat sun", "00:00", "00:00"),

    faqs: [
      ["Do I need an appointment?", "Emergency care never needs one. For specialists, call or email us and we confirm a time the same day."],
      ["Which insurance do you accept?", "We work with most major insurers. Send us your policy number and we check your cover before you arrive."],
      ["Can a family member stay overnight?", "Yes. Every private room has a sofa bed for one visitor."]
    ]
  }),

  "IT & Software": createExample({
    key: "it",
    slug: "nimbus-software-labs",

    company: {
      companyName: "Nimbus Software Labs",
      industry: "IT & Software",
      tagline: "Software your team will actually enjoy using",
      aboutCompany:
        "Nimbus is a product team of 40 designers and engineers in Pune. We build web apps, mobile apps and cloud platforms for companies that have outgrown spreadsheets and old systems.\n\nYou see working software every two weeks, speak directly with the people writing it, and own every line of code."
    },

    founder: {
      name: "Arjun Rao",
      role: "Founder & CEO",
      bio:
        "Arjun wrote payment software for ten years before starting Nimbus at a shared desk in 2014. He reviews every project plan and still ships code on Fridays."
    },

    services: [
      ["Web Applications", "Fast, secure web apps for customers and staff, designed around the way they work."],
      ["Mobile Apps", "Android and iOS apps from one codebase, released and maintained for you."],
      ["Cloud & DevOps", "Move to the cloud without downtime, with monitoring and automatic backups."],
      ["Data & Dashboards", "One reliable set of numbers from all your systems, refreshed as you work."],
      ["Product Design", "Research, prototypes and interface design tested with real users first."],
      ["Support & Maintenance", "A named engineer, a clear response time and monthly improvements."]
    ],

    portfolio: [
      ["Clinic Booking Platform", "Online booking for 60 clinics that cut missed appointments by a third."],
      ["Warehouse Control Panel", "Live stock and dispatch screens for a distributor with nine warehouses."],
      ["Learning App for Schools", "Lessons that work offline, used in 140 schools across Maharashtra."]
    ],

    stats: [236, 118],

    reviews: [
      ["Neha S.", 5, "They asked better questions than any vendor we met, and delivered two weeks early."],
      ["Vikram J.", 5, "Our staff learned the new system in a morning. Support answers within the hour."],
      ["Farah A.", 5, "Honest estimates, steady progress every sprint and clean code our team could take over."]
    ],

    contact: {
      phone: "+91 20 4100 7700",
      email: "hello@nimbuslabs.example",
      address: "5th Floor, Cerebrum IT Park, Kalyani Nagar, Pune 411014",
      map: "Kalyani Nagar, Pune"
    },

    openingHours: everyDay("mon tue wed thu fri", "09:30", "18:30"),

    faqs: [
      ["How long does a project take?", "Most first versions are live in 8 to 12 weeks. You get a dated plan before we start."],
      ["Do you work with an existing system?", "Yes. About half of our projects improve or replace part of a system that must stay online."],
      ["Who owns the code?", "You do, from the first day. It lives in your own repository."]
    ]
  }),

  "Real Estate": createExample({
    key: "real-estate",
    slug: "skyline-realty",

    company: {
      companyName: "Skyline Realty",
      industry: "Real Estate",
      tagline: "Homes chosen with care, sold with honesty",
      aboutCompany:
        "Skyline Realty helps families buy, sell and rent homes across Hyderabad. We visit and check every property ourselves, from the title deeds to the water pressure, before it reaches our list.\n\nOne adviser stays with you from the first visit to the day you collect the keys."
    },

    founder: {
      name: "Kavya Shetty",
      role: "Founder & Managing Partner",
      bio:
        "Kavya trained as an architect and grew tired of seeing buyers pay for problems nobody mentioned. She founded Skyline in 2011 to sell homes the way she would want to buy one."
    },

    services: [
      ["Buying a Home", "A shortlist that fits your budget and commute, with every document checked."],
      ["Selling Your Property", "Honest pricing, professional photos and visits arranged around your day."],
      ["Rentals & Leasing", "Verified tenants, clear agreements and rent collected on time."],
      ["Legal & Loan Support", "Title checks, registration and bank paperwork handled by our own team."]
    ],

    portfolio: [
      ["Palm Grove Villas", "Twenty-two villas around a shared garden in Kokapet, sold out in five months."],
      ["The Courtyard House", "A family home in Jubilee Hills, restored and matched with its new owners."],
      ["Marina Towers", "Office floors leased to eleven companies in the financial district."]
    ],

    stats: [412, 1860],

    reviews: [
      ["Anita & Rohan", 5, "They told us not to buy two of the homes we liked, and were right both times."],
      ["Suresh K.", 5, "Sold our flat in three weeks at the price they promised."],
      ["Leela V.", 4, "Every document was ready before we asked. A calm way to buy a first home."]
    ],

    contact: {
      phone: "+91 40 4500 3300",
      email: "homes@skylinerealty.example",
      address: "Plot 44, Road No. 36, Jubilee Hills, Hyderabad 500033",
      map: "Jubilee Hills, Hyderabad"
    },

    openingHours: [
      ...everyDay("mon tue wed thu fri sat", "10:00", "19:00"),
      ...everyDay("sun", "11:00", "16:00")
    ],

    faqs: [
      ["Do buyers pay a fee?", "Our fee is 1% of the sale price and is agreed in writing before the first visit."],
      ["Can you help with a home loan?", "Yes. We compare offers from several banks and prepare the paperwork."],
      ["Can I visit on a weekend?", "Yes, seven days a week. Book a visit a day ahead."]
    ]
  }),

  Restaurant: createExample({
    key: "restaurant",
    slug: "spice-garden",

    company: {
      companyName: "Spice Garden",
      industry: "Restaurant",
      tagline: "Slow-cooked Indian food, made the way our grandmothers did",
      aboutCompany:
        "Spice Garden is a family restaurant in the heart of Kochi. Our spices are roasted and ground every morning, the seafood arrives from the harbour at dawn, and the biryani is sealed and cooked over coals for three hours.\n\nCome for a quick lunch, or book the long table and stay all evening."
    },

    founder: {
      name: "Imran Qureshi",
      role: "Founder & Head Chef",
      bio:
        "Imran learned to cook in his grandmother's kitchen and trained in hotels in Lucknow and Dubai. He opened Spice Garden in 2016 with six tables and her biryani recipe."
    },

    services: [
      ["Dum Biryani", "Long-grain rice and tender mutton, sealed and slow-cooked over coals."],
      ["Butter Chicken", "Charcoal-grilled chicken in a tomato and fenugreek gravy."],
      ["Harbour Fish Curry", "The catch of the day with coconut, raw mango and curry leaves."],
      ["Tandoor Platter", "Paneer, prawns and kebabs straight from the clay oven."],
      ["Garden Thali", "Nine small dishes that change with the season, fully vegetarian."],
      ["Catering", "Our kitchen at your wedding, office or home, for 20 to 400 guests."]
    ],

    portfolio: [
      ["Biryani Sundays", "Three regional biryanis served from noon until the pots are empty."],
      ["The Chef's Table", "Seven courses for eight guests, cooked in front of you every Friday."],
      ["Private Dining", "The upstairs room for birthdays and family gatherings of up to 60."]
    ],

    stats: [320, 96000],

    reviews: [
      ["Joseph T.", 5, "The biryani arrives sealed and the whole table goes quiet. Worth the drive every time."],
      ["Priya R.", 5, "They remembered my daughter's allergy from our last visit. That says everything."],
      ["Dev M.", 4, "Busy at weekends, so book ahead. The fish curry is the best in the city."]
    ],

    contact: {
      phone: "+91 484 400 5500",
      email: "table@spicegarden.example",
      address: "18 Princess Street, Fort Kochi, Kochi 682001",
      map: "Princess Street, Fort Kochi"
    },

    openingHours: [
      ...everyDay("tue wed thu fri", "12:00", "23:00"),
      ...everyDay("sat sun", "11:00", "23:30")
    ],

    faqs: [
      ["Do I need to book a table?", "For lunch, just walk in. For dinner and weekends, please book a day ahead."],
      ["Do you have vegetarian and vegan dishes?", "Yes, more than half the menu, cooked in separate pans."],
      ["Is there parking?", "Yes, for 25 cars, behind the restaurant."]
    ]
  })
};

export default exampleSites;

// "hospital" → { industry: "Healthcare", key, slug, business }
export const getExample = (key) => {
  const found = Object.entries(exampleSites)
    .find(([, example]) => example.key === key);

  return found ? { industry: found[0], ...found[1] } : null;
};
