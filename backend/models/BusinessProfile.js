import mongoose from "mongoose";

// The user's own look. A field that is not set keeps the industry's look.
const designSchema = new mongoose.Schema(
  {
    primaryColor: String,
    accentColor: String,
    font: String,
    corners: String,
    bannerImageUrl: String
  },
  { _id: false }
);

const businessProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    isDraft: {
      type: Boolean,
      default: false
    },

    draftData: mongoose.Schema.Types.Mixed,

    companyName: {
      type: String,
      required() {
        return !this.isDraft;
      },
      trim: true
    },

    slug: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true
    },

    industry: {
      type: String,
      enum: [
        "Healthcare",
        "IT & Software",
        "Real Estate",
        "Restaurant"
      ],
      required() {
        return !this.isDraft;
      }
    },

    logo: String,
    tagline: String,
    about: String,

    founder: {
      name: String,
      designation: String,
      image: String,
      description: String
    },

    services: [
      {
        name: String,
        description: String,
        image: String
      }
    ],

    portfolio: [
      {
        title: String,
        description: String,
        image: String
      }
    ],

    gallery: [String],

    statistics: [
      {
        label: String,
        value: String
      }
    ],

    reviews: [
      {
        customerName: String,
        rating: Number,
        comment: String
      }
    ],

    mapLocation: String,

    contact: {
      email: String,
      phone: String,
      address: String
    },

    socialLinks: {
      website: String,
      facebook: String,
      instagram: String,
      linkedin: String
    },

    // Optional extras, shown by every template when filled in
    whatsapp: String,

    openingHours: [
      {
        _id: false,
        day: String,
        open: String,
        close: String
      }
    ],

    faqs: [
      {
        _id: false,
        question: String,
        answer: String
      }
    ],

    design: designSchema,

    selectedPlan: {
      type: String,
      enum: [
        "Basic",
        "Standard",
        "Professional",
        "Premium"
      ]
    },

    price: Number,

    isPaid: {
      type: Boolean,
      default: false
    },

    isPublished: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

businessProfileSchema.index(
  { userId: 1 },
  {
    unique: true,
    partialFilterExpression: { isDraft: true }
  }
);

const BusinessProfile = mongoose.model(
  "BusinessProfile",
  businessProfileSchema
);

export default BusinessProfile;