const industryMap = {
  hospital: "Healthcare",
  it: "IT & Software",
  "real-estate": "Real Estate",
  restaurant: "Restaurant"
};

const reverseIndustryMap = {
  Healthcare: "hospital",
  "IT & Software": "it",
  "Real Estate": "real-estate",
  Restaurant: "restaurant"
};

const designFields = [
  "primaryColor",
  "accentColor",
  "font",
  "corners",
  "bannerImageUrl"
];

// An empty design is not stored at all
const mapDesignToDB = (design) => {
  return design && Object.keys(design).length > 0 ? design : undefined;
};

// Holds only the fields that are set
const mapDesignToResponse = (design) => {
  return Object.fromEntries(
    designFields
      .filter((field) => design?.[field])
      .map((field) => [field, design[field]])
  );
};

const mapServices = (services) => {
  return services.map((service) => ({
    name: service.title,
    description: service.description,
    image: service.imageUrl
  }));
};

const mapPortfolio = (portfolio) => {
  return portfolio.map((project) => ({
    title: project.title,
    description: project.description,
    image: project.imageUrl
  }));
};

const mapReviews = (reviews) => {
  return reviews.map((review) => ({
    customerName: review.name,
    comment: review.comment,
    rating: review.rating
  }));
};

export const mapWebsiteToDB = (data) => {
  return {
    companyName: data.companyName,

    tagline: data.tagline,

    industry: industryMap[data.industry],

    about: data.aboutCompany,

    logo: data.logoUrl,

    founder: {
      name: data.founderName,
      designation: data.founderDesignation,
      image: data.founderPhotoUrl,
      description: data.aboutFounder
    },

    services: mapServices(data.services),

    portfolio: mapPortfolio(data.portfolio),

    gallery: data.galleryImages,

    statistics: [
      {
        label: "Total Projects",
        value: String(data.totalProjects)
      },
      {
        label: "Total Clients",
        value: String(data.totalClients)
      }
    ],

    reviews: mapReviews(data.reviews),

    mapLocation: data.googleMapLink,

    contact: {
      phone: data.phone,
      email: data.email,
      address: data.address
    },

    socialLinks: {
      website: data.socialLinks?.website,
      facebook: data.socialLinks?.facebook,
      instagram: data.socialLinks?.instagram,
      linkedin: data.socialLinks?.linkedin
    },

    whatsapp: data.whatsapp,

    openingHours: data.openingHours,

    faqs: data.faqs,

    design: mapDesignToDB(data.design)
  };
};

export const mapWebsiteToResponse = (website) => {
  const totalProjects = website.statistics?.find(
    (stat) => stat.label === "Total Projects"
  );

  const totalClients = website.statistics?.find(
    (stat) => stat.label === "Total Clients"
  );

  return {
    id: website._id,

    companyName: website.companyName,

    tagline: website.tagline,

    industry: reverseIndustryMap[website.industry],

    aboutCompany: website.about,

    logoUrl: website.logo,

    founderName: website.founder?.name,

    founderDesignation: website.founder?.designation,

    founderPhotoUrl: website.founder?.image,

    aboutFounder: website.founder?.description,

    services: (website.services || []).map((service) => ({
      title: service.name,
      description: service.description,
      imageUrl: service.image
    })),

    portfolio: (website.portfolio || []).map((project) => ({
      title: project.title,
      description: project.description,
      imageUrl: project.image
    })),

    galleryImages: website.gallery || [],

    totalProjects: Number(totalProjects?.value ?? 0),

    totalClients: Number(totalClients?.value ?? 0),

    reviews: (website.reviews || []).map((review) => ({
      name: review.customerName,
      comment: review.comment,
      rating: review.rating
    })),

    googleMapLink: website.mapLocation,

    phone: website.contact?.phone,

    email: website.contact?.email,

    address: website.contact?.address,

    socialLinks: {
      website: website.socialLinks?.website,
      facebook: website.socialLinks?.facebook,
      instagram: website.socialLinks?.instagram,
      linkedin: website.socialLinks?.linkedin
    },

    whatsapp: website.whatsapp,

    openingHours: (website.openingHours || []).map((entry) => ({
      day: entry.day,
      open: entry.open,
      close: entry.close
    })),

    faqs: (website.faqs || []).map((faq) => ({
      question: faq.question,
      answer: faq.answer
    })),

    design: mapDesignToResponse(website.design),

    selectedPlan: website.selectedPlan,

    price: website.price,

    isPaid: website.isPaid,

    isPublished: website.isPublished,

    slug: website.slug,

    createdAt: website.createdAt,

    updatedAt: website.updatedAt
  };
};

const updateStatistic = (website, label, value) => {
  const statistic = website.statistics.find(
    (stat) => stat.label === label
  );

  if (statistic) {
    statistic.value = String(value);
  } else {
    website.statistics.push({
      label,
      value: String(value)
    });
  }
};

export const mapWebsiteUpdateToDB = (website, data) => {
  if (data.companyName !== undefined) {
    website.companyName = data.companyName;
  }

  if (data.tagline !== undefined) {
    website.tagline = data.tagline;
  }

  if (data.industry !== undefined) {
    const industry = industryMap[data.industry];

    // Colors picked for a hospital must not stay on a restaurant.
    if (industry !== website.industry) {
      website.design = undefined;
    }

    website.industry = industry;
  }

  if (data.aboutCompany !== undefined) {
    website.about = data.aboutCompany;
  }

  if (data.logoUrl !== undefined) {
    website.logo = data.logoUrl;
  }

  if (data.founderName !== undefined) {
    website.founder.name = data.founderName;
  }

  if (data.founderDesignation !== undefined) {
    website.founder.designation = data.founderDesignation;
  }

  if (data.founderPhotoUrl !== undefined) {
    website.founder.image = data.founderPhotoUrl;
  }

  if (data.aboutFounder !== undefined) {
    website.founder.description = data.aboutFounder;
  }

  if (data.services !== undefined) {
    website.services = mapServices(data.services);
  }

  if (data.portfolio !== undefined) {
    website.portfolio = mapPortfolio(data.portfolio);
  }

  if (data.galleryImages !== undefined) {
    website.gallery = data.galleryImages;
  }

  if (data.totalProjects !== undefined) {
    updateStatistic(
      website,
      "Total Projects",
      data.totalProjects
    );
  }

  if (data.totalClients !== undefined) {
    updateStatistic(
      website,
      "Total Clients",
      data.totalClients
    );
  }

  if (data.reviews !== undefined) {
    website.reviews = mapReviews(data.reviews);
  }

  if (data.googleMapLink !== undefined) {
    website.mapLocation = data.googleMapLink;
  }

  if (data.phone !== undefined) {
    website.contact.phone = data.phone;
  }

  if (data.email !== undefined) {
    website.contact.email = data.email;
  }

  if (data.address !== undefined) {
    website.contact.address = data.address;
  }

  if (data.socialLinks !== undefined) {
    const platforms = [
      "website",
      "facebook",
      "instagram",
      "linkedin"
    ];

    for (const platform of platforms) {
      if (Object.hasOwn(data.socialLinks, platform)) {
        website.socialLinks[platform] =
          data.socialLinks[platform];
      }
    }
  }

  if (data.whatsapp !== undefined) {
    website.whatsapp = data.whatsapp;
  }

  if (data.openingHours !== undefined) {
    website.openingHours = data.openingHours;
  }

  if (data.faqs !== undefined) {
    website.faqs = data.faqs;
  }

  // Replaces the whole design, so a missing field gets the industry's look.
  if (data.design !== undefined) {
    website.design = mapDesignToDB(data.design);
  }

  return website;
};