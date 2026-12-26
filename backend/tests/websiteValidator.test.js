import test from "node:test";
import assert from "node:assert/strict";

import {
  createWebsiteSchema,
  updateWebsiteSchema
} from "../validators/websiteValidator.js";

const validWebsite = {
  companyName: "Apex Hospital",

  tagline: "Your Health Our Priority",

  industry: "hospital",

  aboutCompany: "Providing quality healthcare services.",

  logoUrl: "https://example.com/logo.png",

  founderPhotoUrl: "https://example.com/founder.jpg",

  aboutFounder: "Experienced healthcare professional.",

  galleryImages: [
    "https://example.com/gallery1.jpg",
    "https://example.com/gallery2.jpg"
  ],

  services: [
    {
      title: "Cardiology",
      description: "Heart care and treatment"
    }
  ],

  portfolio: [
    {
      title: "Healthcare Project",
      description: "Completed healthcare project",
      imageUrl: "https://example.com/project.jpg"
    }
  ],

  totalProjects: 100,

  totalClients: 500,

  reviews: [
    {
      name: "Ravi",
      comment: "Excellent service"
    }
  ],

  googleMapLink: "https://www.google.com/maps/place/Hyderabad",

  phone: "9876543210",

  email: "contact@example.com",

  address: "Gachibowli, Hyderabad",

  socialLinks: {
    facebook: "https://www.facebook.com/apexhospital",
    instagram: "https://www.instagram.com/apexhospital"
  }
};

function validateWebsite(changes) {
  return createWebsiteSchema.safeParse({
    ...validWebsite,
    ...changes
  });
}

function assertInvalidField(changes, field) {
  const result = validateWebsite(changes);

  assert.equal(result.success, false);

  assert.ok(
    result.error.issues.some(
      (issue) => issue.path[0] === field
    )
  );
}

test("Accept valid business profile", () => {
  const result = createWebsiteSchema.safeParse(validWebsite);

  assert.equal(result.success, true);
  assert.equal(result.data.companyName, "Apex Hospital");
  assert.equal(result.data.industry, "hospital");
});

test("Accept a profile without any founder details", () => {
  const profile = { ...validWebsite };
  delete profile.founderName;
  delete profile.founderDesignation;
  delete profile.founderPhotoUrl;
  delete profile.aboutFounder;

  const result = createWebsiteSchema.safeParse(profile);

  assert.equal(result.success, true);
  assert.equal(result.data.founderName, undefined);
  assert.equal(result.data.founderPhotoUrl, undefined);
  assert.equal(result.data.aboutFounder, undefined);
});
test("Reject empty company name", () => {
  assertInvalidField({ companyName: "" }, "companyName");
});

test("Reject whitespace-only company name", () => {
  assertInvalidField({ companyName: "   " }, "companyName");
});

test("Reject empty tagline", () => {
  assertInvalidField({ tagline: "" }, "tagline");
});

test("Reject unsupported industry", () => {
  assertInvalidField({ industry: "unknown" }, "industry");
});

test("Accept a profile without the optional descriptions and address", () => {
  for (const value of ["", undefined]) {
    const result = validateWebsite({
      aboutCompany: value,
      aboutFounder: value,
      address: value
    });

    assert.equal(result.success, true);
  }
});

test("Optional text can be cleared, and is left alone when not sent", () => {
  const cleared = updateWebsiteSchema.safeParse({ aboutCompany: "" });
  const untouched = updateWebsiteSchema.safeParse({ tagline: "New" });

  assert.deepEqual(cleared.data, { aboutCompany: "" });
  assert.deepEqual(untouched.data, { tagline: "New" });
});

test("Reject company description over 3000 characters", () => {
  assertInvalidField({ aboutCompany: "x".repeat(3001) }, "aboutCompany");
});

test("Reject invalid logo URL", () => {
  assertInvalidField({ logoUrl: "invalid-url" }, "logoUrl");
});

test("Reject HTTP logo URL", () => {
  assertInvalidField({
    logoUrl: "http://example.com/logo.png"
  }, "logoUrl");
});

test("Reject invalid founder photo URL", () => {
  assertInvalidField({
    founderPhotoUrl: "invalid"
  }, "founderPhotoUrl");
});

test("Reject founder description over 2000 characters", () => {
  assertInvalidField({ aboutFounder: "x".repeat(2001) }, "aboutFounder");
});

test("Reject invalid gallery image URL", () => {
  assertInvalidField({
    galleryImages: ["invalid-url"]
  }, "galleryImages");
});

test("Reject more than 20 gallery images", () => {
  assertInvalidField({
    galleryImages: Array(21).fill("https://example.com/image.jpg")
  }, "galleryImages");
});

test("Reject empty services array", () => {
  assertInvalidField({ services: [] }, "services");
});

test("Reject service without title", () => {
  assertInvalidField({
    services: [
      {
        description: "Healthcare services"
      }
    ]
  }, "services");
});

test("Reject portfolio with empty project title", () => {
  assertInvalidField({
    portfolio: [
      {
        title: "",
        description: "Project description"
      }
    ]
  }, "portfolio");
});

test("Default omitted collections to empty arrays", () => {
  const result = validateWebsite({
    galleryImages: undefined,
    portfolio: undefined,
    reviews: undefined
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data.galleryImages, []);
  assert.deepEqual(result.data.portfolio, []);
  assert.deepEqual(result.data.reviews, []);
});

test("Reject negative total projects", () => {
  assertInvalidField({ totalProjects: -10 }, "totalProjects");
});

test("Reject decimal total projects", () => {
  assertInvalidField({ totalProjects: 2.5 }, "totalProjects");
});

test("Reject negative total clients", () => {
  assertInvalidField({ totalClients: -5 }, "totalClients");
});

test("Reject string total clients", () => {
  assertInvalidField({ totalClients: "100" }, "totalClients");
});

test("Accept zero projects and zero clients", () => {
  const result = validateWebsite({
    totalProjects: 0,
    totalClients: 0
  });

  assert.equal(result.success, true);
});

test("Reject empty reviewer name", () => {
  assertInvalidField({
    reviews: [
      {
        name: "",
        comment: "Good service"
      }
    ]
  }, "reviews");
});

test("Reject empty review comment", () => {
  assertInvalidField({
    reviews: [
      {
        name: "Ravi",
        comment: ""
      }
    ]
  }, "reviews");
});

test("Reject non-Google Maps URL", () => {
  assertInvalidField({
    googleMapLink: "https://example.com/location"
  }, "googleMapLink");
});

test("Accept Google Maps shared URL", () => {
  const result = validateWebsite({
    googleMapLink: "https://maps.app.goo.gl/example"
  });

  assert.equal(result.success, true);
});

test("Reject invalid phone number", () => {
  assertInvalidField({ phone: "12345" }, "phone");
});

test("Accept phone number with country code", () => {
  const result = validateWebsite({
    phone: "+919876543210"
  });

  assert.equal(result.success, true);
});

test("Reject invalid email address", () => {
  assertInvalidField({ email: "invalid-email" }, "email");
});

test("Convert email to lowercase", () => {
  const result = validateWebsite({
    email: "CONTACT@EXAMPLE.COM"
  });

  assert.equal(result.success, true);
  assert.equal(result.data.email, "contact@example.com");
});

test("Reject business address over 500 characters", () => {
  assertInvalidField({ address: "x".repeat(501) }, "address");
});

test("Accept empty optional social media links", () => {
  const result = validateWebsite({
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: ""
    }
  });

  assert.equal(result.success, true);
  assert.equal(result.data.socialLinks.facebook, undefined);
});

test("Accept partial phone number update", () => {
  const result = updateWebsiteSchema.safeParse({
    phone: "9123456789"
  });

  assert.equal(result.success, true);
  assert.equal(result.data.phone, "9123456789");
});

test("Reject empty update request", () => {
  const result = updateWebsiteSchema.safeParse({});

  assert.equal(result.success, false);
});

test("Reject negative statistics during update", () => {
  const result = updateWebsiteSchema.safeParse({
    totalProjects: -1
  });

  assert.equal(result.success, false);
});

test("Reject unauthorized user ID update", () => {
  const result = updateWebsiteSchema.safeParse({
    companyName: "New Company",
    userId: "another-user"
  });

  assert.equal(result.success, false);
});

test("Reject unauthorized publication status update", () => {
  const result = updateWebsiteSchema.safeParse({
    companyName: "New Company",
    isPublished: true
  });

  assert.equal(result.success, false);
});

test("Reject unauthorized payment status update", () => {
  const result = updateWebsiteSchema.safeParse({
    companyName: "New Company",
    paymentStatus: "paid"
  });

  assert.equal(result.success, false);
});

test("Reject unauthorized slug update", () => {
  const result = updateWebsiteSchema.safeParse({
    companyName: "New Company",
    slug: "new-slug"
  });

  assert.equal(result.success, false);
});

test("Preserve omitted collections during partial update", () => {
  const result = updateWebsiteSchema.safeParse({
    companyName: "Updated Hospital"
  });

  assert.equal(result.success, true);

  assert.deepEqual(result.data, {
    companyName: "Updated Hospital"
  });
});

test("Accept clearing gallery images intentionally", () => {
  const result = updateWebsiteSchema.safeParse({
    galleryImages: []
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data.galleryImages, []);
});

// Optional extras

test("The extras are optional", () => {
  const result = validateWebsite({});

  assert.equal(result.success, true);

  for (const field of ["whatsapp", "openingHours", "faqs"]) {
    assert.equal(Object.hasOwn(result.data, field), false);
  }
});

test("Accept all extras", () => {
  const result = validateWebsite({
    whatsapp: "+919876543210",
    openingHours: [
      { day: "mon", open: "09:00", close: "18:00" },
      // Open past midnight, and open 24 hours
      { day: "fri", open: "18:00", close: "02:00" },
      { day: "sun", open: "00:00", close: "00:00" }
    ],
    faqs: [{ question: "Is there parking?", answer: "Yes." }]
  });

  assert.equal(result.success, true);
});

const monday = { day: "mon", open: "09:00", close: "18:00" };
const faq = { question: "Is there parking?", answer: "Yes." };

const invalidExtras = [
  ["a short WhatsApp number", { whatsapp: "12345" }],
  ["a WhatsApp link", { whatsapp: "https://wa.me/919876543210" }],
  ["an unknown day", { openingHours: [{ ...monday, day: "monday" }] }],
  ["a wrong time", { openingHours: [{ ...monday, close: "24:00" }] }],
  ["a missing time", { openingHours: [{ day: "mon", open: "09:00" }] }],
  ["the same day twice", { openingHours: [monday, monday] }],
  ["an empty question", { faqs: [{ ...faq, question: " " }] }],
  ["an empty answer", { faqs: [{ ...faq, answer: "" }] }],
  ["too many questions", { faqs: Array(16).fill(faq) }]
];

for (const [name, changes] of invalidExtras) {
  test(`Reject ${name}`, () => {
    assertInvalidField(changes, Object.keys(changes)[0]);
  });
}

// Design

const design = {
  primaryColor: "#1976D2",
  accentColor: "#ffaa00",
  font: "elegant",
  corners: "round",
  bannerImageUrl: "https://example.com/banner.jpg"
};

test("Accept a full, partial, empty or removed design", () => {
  for (const value of [design, { font: "modern" }, {}, null]) {
    const created = validateWebsite({ design: value });
    const updated = updateWebsiteSchema.safeParse({ design: value });

    assert.deepEqual(created.data.design, value);
    assert.deepEqual(updated.data.design, value);
  }
});

test("The design is optional", () => {
  const result = validateWebsite({});

  assert.equal(result.success, true);
  assert.equal(Object.hasOwn(result.data, "design"), false);
});

const invalidDesigns = [
  ["a color name", { primaryColor: "blue" }],
  ["a short color", { accentColor: "#fff" }],
  ["CSS code in a color", { primaryColor: "#1976D2;color:red" }],
  ["an unknown font", { font: "Comic Sans" }],
  ["unknown corners", { corners: "wavy" }],
  ["a banner without HTTPS", { bannerImageUrl: "http://example.com/a.jpg" }],
  ["an empty banner", { bannerImageUrl: "" }],
  ["an unknown design field", { layout: "medical" }]
];

for (const [name, value] of invalidDesigns) {
  test(`Reject ${name}`, () => {
    assertInvalidField({ design: value }, "design");
  });
}
