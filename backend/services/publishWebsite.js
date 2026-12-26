import mongoose from "mongoose";

import BusinessProfile from "../models/BusinessProfile.js";
import OrderPayment from "../models/OrderPayment.js";
import Template from "../models/Template.js";

import generateSlug from "../utils/generateSlug.js";
import getClientUrl from "../utils/clientUrl.js";
import paymentSource from "../utils/paymentSource.js";

const MAX_SLUG_ATTEMPTS = 5;

const isDuplicateSlug = (error) =>
  error.code === 11000 &&
  (
    error.keyPattern?.slug === 1 ||
    error.keyValue?.slug !== undefined
  );

const mapResult = (order, website) => ({
  payment: {
    id: order._id,
    transactionId: order.transactionId,
    planName: order.planName,
    amount: order.amount,
    currency: "INR",
    paymentStatus: "paid",
    ...paymentSource(order.transactionId)
  },

  website: {
    id: website._id,
    companyName: website.companyName,
    slug: website.slug,
    selectedPlan: website.selectedPlan,
    isPaid: website.isPaid,
    isPublished: website.isPublished,
    publicUrl: `${getClientUrl()}/site/${website.slug}`
  }
});

const saveAndPublish = async (details, session) => {
  const { userId, businessProfileId, plan, transactionId } = details;

  const website = await BusinessProfile.findOne({
    _id: businessProfileId,
    userId,
    isDraft: { $ne: true }
  }).session(session);

  if (!website) {
    return { status: 404, message: "Business profile not found" };
  }

  if (website.isPaid) {
    // The same Stripe payment comes in twice when the page is refreshed or
    // the webhook was faster. A simulated payment always has a new ID.
    const savedOrder = paymentSource(transactionId).simulated
      ? null
      : await OrderPayment.findOne({
        transactionId,
        businessProfileId: website._id
      }).session(session);

    return savedOrder
      ? mapResult(savedOrder, website)
      : { status: 409, message: "Payment already completed" };
  }

  website.slug = website.slug || await generateSlug(website.companyName);
  website.selectedPlan = plan.name;
  website.price = plan.price;
  website.isPaid = true;
  website.isPublished = true;

  await website.save({ session });

  const template = await Template.findOne({
    tierName: plan.name
  }).session(session);

  const order = new OrderPayment({
    userId,
    businessProfileId: website._id,
    templateId: template?._id,
    planName: plan.name,
    amount: plan.price,
    paymentStatus: "paid",
    transactionId
  });

  await order.save({ session });

  return mapResult(order, website);
};

// Records a simulated non-success outcome without changing or publishing the website.
export const recordMockAttempt = async ({
  userId,
  businessProfileId,
  plan,
  paymentStatus,
  transactionId
}) => mongoose.connection.transaction(async (session) => {
  const website = await BusinessProfile.findOne({
    _id: businessProfileId,
    userId,
    isDraft: { $ne: true }
  }).session(session);

  if (!website) {
    return { status: 404, message: "Business profile not found" };
  }

  if (website.isPaid) {
    return { status: 409, message: "Payment already completed" };
  }

  const template = await Template.findOne({
    tierName: plan.name
  }).session(session);

  const order = new OrderPayment({
    userId,
    businessProfileId: website._id,
    templateId: template?._id,
    planName: plan.name,
    amount: plan.price,
    paymentStatus,
    transactionId
  });

  await order.save({ session });

  return {
    payment: {
      id: order._id,
      transactionId: order.transactionId,
      planName: order.planName,
      amount: order.amount,
      currency: "INR",
      paymentStatus: order.paymentStatus,
      ...paymentSource(order.transactionId)
    }
  };
});
// Saves the payment and publishes the website in one transaction. Returns
// { payment, website }, or { status, message } when it is not possible.
const publishWebsite = async (details) => {
  for (let attempt = 1; attempt <= MAX_SLUG_ATTEMPTS; attempt++) {
    try {
      return await mongoose.connection.transaction(
        (session) => saveAndPublish(details, session)
      );
    } catch (error) {
      // Another website took the same address at this moment: try the next one
      if (!isDuplicateSlug(error)) throw error;
    }
  }

  return {
    status: 409,
    message: "Unable to generate a unique website URL. Please retry",
    canRetry: true
  };
};

export default publishWebsite;
