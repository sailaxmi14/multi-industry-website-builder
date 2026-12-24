import slugify from "slugify";
import BusinessProfile from "../models/BusinessProfile.js";

const generateSlug = async (companyName) => {
  if (
    typeof companyName !== "string" ||
    !companyName.trim()
  ) {
    throw new Error("Company name is required");
  }

  const baseSlug = slugify(companyName, {
    lower: true,
    strict: true,
    trim: true
  }) || "business";

  let slug = baseSlug;
  let counter = 2;

  while (await BusinessProfile.exists({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
};

export default generateSlug;