import sharp from "sharp";
import cloudinary from "../config/cloudinary.js";

const allowedFormats = ["jpeg", "png", "webp"];

const validateImage = async (file) => {
  try {
    if (!file?.buffer || file.buffer.length === 0) {
      throw new Error("Empty image");
    }

    const image = sharp(file.buffer, {
      limitInputPixels: 25000000,
      failOn: "warning"
    });

    const metadata = await image.metadata();

    if (!allowedFormats.includes(metadata.format)) {
      throw new Error("Unsupported image format");
    }

    if (file.mimetype !== `image/${metadata.format}`) {
      throw new Error("Image type mismatch");
    }

    if (metadata.pages && metadata.pages > 1) {
      throw new Error("Animated images are not supported");
    }

    const processedImage = await image
      .rotate()
      .resize({
        width: 2000,
        height: 2000,
        fit: "inside",
        withoutEnlargement: true
      })
      .toBuffer();

    return processedImage;

  } catch {
    const error = new Error(
      "Invalid, corrupted or unsupported image"
    );

    error.code = "INVALID_IMAGE";

    throw error;
  }
};

export const uploadToCloudinary = async (file) => {
  const imageBuffer = await validateImage(file);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "clickngo/business-images",
        resource_type: "image",
        allowed_formats: ["jpg", "png", "webp"],
        overwrite: false
      },
      (error, result) => {
        if (error || !result) {
          const uploadError = new Error(
            "Image upload failed"
          );

          uploadError.code = "UPLOAD_FAILED";

          return reject(uploadError);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          format: result.format
        });
      }
    );

    uploadStream.on("error", () => {
      const error = new Error("Image upload failed");

      error.code = "UPLOAD_FAILED";

      reject(error);
    });

    uploadStream.end(imageBuffer);
  });
};