import mongoose from "mongoose";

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

        // Reference to the purchased tier in the templates collection.
        templateId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Template"
        },

        planName: {
            type: String,
            enum: [
                "Basic",
                "Standard",
                "Professional",
                "Premium"
            ],
            required: true
        },

        amount: {
            type: Number,
            required: true
        },

        paymentStatus: {
            type: String,
            // "paid" is written by checkout. The capitalised values keep
            // orders saved by earlier versions valid.
            enum: ["paid", "Pending", "Success", "Failed"],
            default: "Pending"
        },

        transactionId: {
            type: String,
            unique: true,
            sparse: true
        }
    },
    { timestamps: true }
);

const OrderPayment = mongoose.model(
    "OrderPayment",
    orderPaymentSchema
);

export default OrderPayment;