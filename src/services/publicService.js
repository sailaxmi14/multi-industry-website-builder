import api from "./api";

// Retrieve a published website using its slug
export const getPublicWebsite = async (slug) => {
  try {
    const response = await api.get(
      `/public/site/${encodeURIComponent(slug)}`
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to retrieve the published website."
    };
  }
};