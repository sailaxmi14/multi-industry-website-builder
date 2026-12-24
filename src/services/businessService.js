import api from "./api";

// Create a new business profile
export const createBusiness = async (businessData) => {
  try {
    const response = await api.post("/website", businessData);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to create business profile."
    };
  }
};

// Retrieve all business profiles of the logged-in user
export const getBusinesses = async () => {
  try {
    const response = await api.get("/website");
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to retrieve business profiles."
    };
  }
};

// Retrieve a business profile by ID
export const getBusinessById = async (businessId) => {
  try {
    const response = await api.get(`/website/${businessId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to retrieve business profile."
    };
  }
};

// Update an existing business profile
export const updateBusiness = async (businessId, businessData) => {
  try {
    const response = await api.put(
      `/website/${businessId}`,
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
    const response = await api.delete(`/website/${businessId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || {
      message: "Unable to delete business profile."
    };
  }
};