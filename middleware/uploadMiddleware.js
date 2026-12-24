import multer from "multer";

const storage = multer.memoryStorage();

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp"
];

const fileFilter = (req, file, callback) => {
  if (allowedTypes.includes(file.mimetype)) {
    return callback(null, true);
  }

  const error = new Error(
    "Only JPG, JPEG, PNG and WebP images are allowed"
  );

  error.code = "INVALID_FILE_TYPE";

  return callback(error, false);
};

const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 7,
    fields: 0,
    parts: 8
  }
});

const uploadFields = upload.fields([
  {
    name: "logo",
    maxCount: 1
  },
  {
    name: "founderPhoto",
    maxCount: 1
  },
  {
    name: "gallery",
    maxCount: 5
  }
]);

export const uploadImages = (req, res, next) => {
  uploadFields(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          success: false,
          message: "Each image must be within the 5 MB limit"
        });
      }

      if (error.code === "LIMIT_FILE_COUNT") {
        return res.status(400).json({
          success: false,
          message: "Maximum 7 images are allowed per request"
        });
      }

      if (error.code === "LIMIT_UNEXPECTED_FILE") {
        return res.status(400).json({
          success: false,
          message: "Unexpected file field or too many images"
        });
      }

      return res.status(400).json({
        success: false,
        message: "Invalid file upload request"
      });
    }

    if (error?.code === "INVALID_FILE_TYPE") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Unable to process uploaded files"
      });
    }

    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one image"
      });
    }

    next();
  });
};