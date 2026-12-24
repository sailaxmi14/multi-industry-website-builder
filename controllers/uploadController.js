import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

const cleanupUploadedImages = async (publicIds) => {
  const results = await Promise.allSettled(
    publicIds.map((publicId) =>
      cloudinary.uploader.destroy(publicId)
    )
  );

  results.forEach((result) => {
    if (result.status === "rejected") {
      console.error("Image cleanup failed");
    }
  });
};

export const uploadBusinessImages = async (req, res) => {
  const uploadedPublicIds = [];

  try {
    const files = req.files;

    if (!files || Object.keys(files).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one image"
      });
    }

    const images = {};

    if (files.logo?.length) {
      const logo = await uploadToCloudinary(files.logo[0]);

      uploadedPublicIds.push(logo.publicId);

      images.logoUrl = logo.url;
    }

    if (files.founderPhoto?.length) {
      const founderPhoto = await uploadToCloudinary(
        files.founderPhoto[0]
      );

      uploadedPublicIds.push(founderPhoto.publicId);

      images.founderPhotoUrl = founderPhoto.url;
    }

    if (files.gallery?.length) {
      images.galleryImages = [];

      for (const file of files.gallery) {
        const galleryImage = await uploadToCloudinary(file);

        uploadedPublicIds.push(galleryImage.publicId);

        images.galleryImages.push(galleryImage.url);
      }
    }

    return res.status(201).json({
      success: true,
      message: "Images uploaded successfully",
      images
    });

  } catch (error) {
    if (uploadedPublicIds.length > 0) {
      await cleanupUploadedImages(uploadedPublicIds);
    }

    if (error.code === "INVALID_IMAGE") {
      return res.status(400).json({
        success: false,
        message: "Invalid, corrupted or unsupported image"
      });
    }

    if (error.code === "UPLOAD_FAILED") {
      return res.status(502).json({
        success: false,
        message: "Image upload failed. Please try again"
      });
    }

    console.error("Image upload error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};