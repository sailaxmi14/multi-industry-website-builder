import mongoose from "mongoose";
import { pricingPlans } from "../config/pricing.js";

const orderPaymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    businessProfileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BusinessProfile",
      required: true
    },

    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Template",
      default: null
    },

    planName: {
      type: String,
      enum: pricingPlans.map((plan) => plan.name),
      required: true
    },

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentStatus: {
      type: String,
      enum: [
        "Pending",
        "Success",
        "Failed"
      ],
      default: "Pending"
    },

    transactionId: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  {
    timestamps: true
  }
);

const OrderPayment = mongoose.model(
  "OrderPayment",
  orderPaymentSchema
);

export default OrderPayment;