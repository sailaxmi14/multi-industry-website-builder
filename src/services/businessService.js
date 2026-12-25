
import api from "./api";

// Create a new business profile
export const createBusiness = async (businessData) => {
  try {
    const response = await api.post("/business", businessData);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to create business profile."
    };
  }
};

// Get the logged-in user's business profiles
export const getBusinesses = async () => {
  try {
    const response = await api.get("/business");
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to retrieve business profiles."
    };
  }
};

// Get one business profile
export const getBusinessById = async (businessId) => {
  try {
    const response = await api.get(`/business/${businessId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to retrieve business profile."
    };
  }
};

// Update a business profile
export const updateBusiness = async (businessId, businessData) => {
  try {
    const response = await api.put(
      `/business/${businessId}`,
      businessData
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to update business profile."
    };
  }
};

// Delete a business profile
export const deleteBusiness = async (businessId) => {
  try {
    const response = await api.delete(`/business/${businessId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to delete business profile."
    };
  }
};
