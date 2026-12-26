// Starting points a client can add with one click and then change.
// services: [title, short description]
const suggestions = {
  Healthcare: {
    taglines: [
      "Trusted care, close to home",
      "Your health, looked after properly",
      "Good doctors. Clear answers. Kind care."
    ],
    services: [
      ["Emergency Care", "Doctors and nurses on duty day and night for urgent cases."],
      ["General Medicine", "Consultations for fever, infections, diabetes and blood pressure."],
      ["Diagnostics", "Blood tests, X-ray and ultrasound with same-day reports."],
      ["Cardiology", "Heart check-ups, ECG and long-term treatment plans."],
      ["Orthopaedics", "Treatment for fractures, joint pain and sports injuries."],
      ["Child Care", "Check-ups, vaccinations and treatment for children."],
      ["Physiotherapy", "Guided exercises to recover after an injury or operation."]
    ],
    questions: [
      "Do I need an appointment?",
      "Which health insurance do you accept?",
      "What are the visiting hours?"
    ]
  },

  "IT & Software": {
    taglines: [
      "Software that does the heavy lifting",
      "From idea to working product",
      "Reliable technology for growing teams"
    ],
    services: [
      ["Web Development", "Fast websites and web apps built around your business."],
      ["Mobile Apps", "Android and iPhone apps, from first sketch to app store."],
      ["Cloud Services", "Moving your systems to the cloud and keeping them running."],
      ["UI/UX Design", "Clear screens that people understand without training."],
      ["Software Testing", "Finding problems before your customers do."],
      ["Cyber Security", "Checks, fixes and monitoring to keep your data safe."],
      ["Support & Maintenance", "Updates, backups and quick help when something breaks."]
    ],
    questions: [
      "How long does a typical project take?",
      "Do you support the software after launch?",
      "How do we get started?"
    ]
  },

  "Real Estate": {
    taglines: [
      "Homes you will be proud to own",
      "Find the right place, without the stress",
      "Honest advice on every property"
    ],
    services: [
      ["Buying a Home", "Shortlists, site visits and help until you get the keys."],
      ["Selling Property", "The right price, good photos and serious buyers."],
      ["Rentals", "Checked homes and offices, with a clear agreement."],
      ["Commercial Spaces", "Shops, offices and warehouses in busy locations."],
      ["Plots & Land", "Clear titles, checked before you visit."],
      ["Home Loan Help", "Support with documents and comparing bank offers."],
      ["Property Management", "Tenants, repairs and rent looked after for you."]
    ],
    questions: [
      "Do you charge a fee to buyers?",
      "Can you help with a home loan?",
      "Can I visit a property at the weekend?"
    ]
  },

  Restaurant: {
    taglines: [
      "Good food, made from scratch",
      "Fresh flavours, warm service",
      "Bring your family. Leave happy."
    ],
    services: [
      ["Dine-In", "A comfortable table for couples, families and groups."],
      ["Takeaway", "Order by phone and collect it hot."],
      ["Home Delivery", "Fresh food delivered to your neighbourhood."],
      ["Catering", "Menus for weddings, offices and family functions."],
      ["Private Dining", "A separate space for birthdays and small events."],
      ["Breakfast", "Fresh breakfast and filter coffee every morning."],
      ["Chef's Specials", "Seasonal dishes that change every week."]
    ],
    questions: [
      "Do I need to book a table?",
      "Do you have vegetarian and vegan dishes?",
      "Is parking available?"
    ]
  }
};

export default suggestions;
