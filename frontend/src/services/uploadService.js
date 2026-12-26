import api from "./api";

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const validateImage = (file) => {
  if (!(file instanceof File)) {
    throw new Error("Please select a valid image file.");
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error(
      "Only JPG, JPEG, PNG and WebP images are allowed."
    );
  }

  if (file.size === 0) {
    throw new Error("Empty images are not allowed.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(
      "Each image must be within the 5 MB limit."
    );
  }
};

export const uploadBusinessImages = async ({
  logo = null,
  founderPhoto = null,
  gallery = []
} = {}) => {
  if (!Array.isArray(gallery)) {
    throw new Error("Invalid gallery images.");
  }

  if (!logo && !founderPhoto && gallery.length === 0) {
    throw new Error("Please upload at least one image.");
  }

  if (gallery.length > 5) {
    throw new Error(
      "Maximum five gallery images are allowed per upload."
    );
  }

  const formData = new FormData();

  if (logo) {
    validateImage(logo);
    formData.append("logo", logo);
  }

  if (founderPhoto) {
    validateImage(founderPhoto);
    formData.append("founderPhoto", founderPhoto);
  }

  for (const file of gallery) {
    validateImage(file);
    formData.append("gallery", file);
  }

  try {
    const response = await api.post(
      "/upload",
      formData
    );

    if (!response.data.success || !response.data.images) {
      throw new Error("Invalid image upload response.");
    }

    return response.data.images;

  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      "Unable to upload images. Please try again.",
      { cause: error }
    );
  }
};