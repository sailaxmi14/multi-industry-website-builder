import mongoose from "mongoose";

const templateSchema = new mongoose.Schema(
  {
    tierName: {
      type: String,
      enum: ["Basic", "Standard", "Professional", "Premium"],
      required: true,
      unique: true,
      
      sparse: true
    },

    price: {
      type: Number,
      enum: [999, 1999, 2999, 3999],
      required: true
    },

    includedFeatures: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

const Template = mongoose.model("Template", templateSchema);

export default Template;
