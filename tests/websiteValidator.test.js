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

test("Reject empty company description", () => {
  assertInvalidField({ aboutCompany: "" }, "aboutCompany");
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

test("Reject empty founder description", () => {
  assertInvalidField({ aboutFounder: "" }, "aboutFounder");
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

test("Reject empty business address", () => {
  assertInvalidField({ address: "   " }, "address");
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