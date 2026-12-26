import api from "./api";

const siteUrl = (slug) => `/public/site/${encodeURIComponent(slug)}`;

// Retrieve a published website using its slug
export const getPublicWebsite = async (slug) => {
  try {
    const response = await api.get(siteUrl(slug));

    return response.data;
  } catch (error) {
    throw {
      status: error.response?.status,
      message: "Unable to load this website. Please try again."
    };
  }
};

