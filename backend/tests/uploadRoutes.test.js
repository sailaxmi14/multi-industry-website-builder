import "./helpers/authVersion.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";

import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import sharp from "sharp";

import { randomBytes } from "node:crypto";
import { EventEmitter } from "node:events";

const environmentKeys = [
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET"
];

const originalEnvironment = {};

for (const key of environmentKeys) {
  originalEnvironment[key] = process.env[key];
}

const testSecret = randomBytes(32).toString("hex");

process.env.JWT_SECRET = testSecret;
process.env.CLOUDINARY_CLOUD_NAME = "test-cloud";
process.env.CLOUDINARY_API_KEY = "123456789";
process.env.CLOUDINARY_API_SECRET = "test-secret";

const { default: uploadRoutes } = await import(
  "../routes/uploadRoutes.js"
);

const { default: cloudinary } = await import(
  "../config/cloudinary.js"
);

const app = express();

app.use("/api/upload", uploadRoutes);

const userId = "111111111111111111111111";

let token;
let jpegImage;
let pngImage;
let webpImage;

before(async () => {
  token = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: "1h"
    }
  );

  const imageOptions = {
    create: {
      width: 100,
      height: 100,
      channels: 3,
      background: {
        r: 30,
        g: 150,
        b: 90
      }
    }
  };

  jpegImage = await sharp(imageOptions)
    .jpeg()
    .toBuffer();

  pngImage = await sharp(imageOptions)
    .png()
    .toBuffer();

  webpImage = await sharp(imageOptions)
    .webp()
    .toBuffer();
});

after(() => {
  for (const key of environmentKeys) {
    if (originalEnvironment[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = originalEnvironment[key];
    }
  }
});

function mockCloudinary(t, options = {}) {
  let uploadCount = 0;

  const uploadedBuffers = [];
  const destroyedIds = [];

  const upload = t.mock.method(
    cloudinary.uploader,
    "upload_stream",
    (settings, callback) => {
      const stream = new EventEmitter();

      stream.end = (buffer) => {
        uploadCount++;

        const currentUpload = uploadCount;

        uploadedBuffers.push(buffer);

        if (options.failAt === currentUpload) {
          callback(new Error("Mock upload failed"), null);
          return;
        }

        if (options.emptyResultAt === currentUpload) {
          callback(null, null);
          return;
        }

        if (options.streamErrorAt === currentUpload) {
          stream.emit("error", new Error("Mock stream error"));
          return;
        }

        callback(null, {
          secure_url:
            `https://example.com/image-${currentUpload}.jpg`,
          public_id: `test-image-${currentUpload}`,
          width: 100,
          height: 100,
          format: "jpg"
        });
      };

      return stream;
    }
  );

  const destroy = t.mock.method(
    cloudinary.uploader,
    "destroy",
    async (publicId) => {
      destroyedIds.push(publicId);

      if (options.cleanupFailure) {
        throw new Error("Mock cleanup failed");
      }

      return { result: "ok" };
    }
  );

  return {
    upload,
    destroy,
    uploadedBuffers,
    destroyedIds
  };
}

function uploadRequest() {
  return request(app)
    .post("/api/upload")
    .set("Authorization", `Bearer ${token}`);
}

// Successful image uploads

test("Upload valid JPEG logo", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);

  assert.equal(
    response.body.message,
    "Images uploaded successfully"
  );

  assert.equal(
    response.body.images.logoUrl,
    "https://example.com/image-1.jpg"
  );

  assert.equal(cloud.upload.mock.callCount(), 1);
  assert.equal(cloud.destroy.mock.callCount(), 0);
});

test("Upload valid PNG logo", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", pngImage, "logo.png");

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(cloud.upload.mock.callCount(), 1);

  const metadata = await sharp(
    cloud.uploadedBuffers[0]
  ).metadata();

  assert.equal(metadata.format, "png");
});

test("Upload valid WebP image", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", webpImage, "logo.webp");

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);

  const metadata = await sharp(
    cloud.uploadedBuffers[0]
  ).metadata();

  assert.equal(metadata.format, "webp");
});

test("Upload founder photo", async (t) => {
  mockCloudinary(t);

  const response = await uploadRequest()
    .attach("founderPhoto", jpegImage, "founder.jpg");

  assert.equal(response.status, 201);

  assert.equal(
    response.body.images.founderPhotoUrl,
    "https://example.com/image-1.jpg"
  );
});

test("Upload multiple gallery images", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("gallery", jpegImage, "gallery1.jpg")
    .attach("gallery", pngImage, "gallery2.png");

  assert.equal(response.status, 201);

  assert.deepEqual(
    response.body.images.galleryImages,
    [
      "https://example.com/image-1.jpg",
      "https://example.com/image-2.jpg"
    ]
  );

  assert.equal(cloud.upload.mock.callCount(), 2);
});

test("Upload logo founder and gallery together", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach("founderPhoto", pngImage, "founder.png")
    .attach("gallery", webpImage, "gallery.webp");

  assert.equal(response.status, 201);

  assert.deepEqual(response.body.images, {
    logoUrl: "https://example.com/image-1.jpg",
    founderPhotoUrl: "https://example.com/image-2.jpg",
    galleryImages: [
      "https://example.com/image-3.jpg"
    ]
  });

  assert.equal(cloud.upload.mock.callCount(), 3);
});

test("Accept maximum five gallery images", async (t) => {
  const cloud = mockCloudinary(t);

  const upload = uploadRequest();

  for (let i = 1; i <= 5; i++) {
    upload.attach("gallery", jpegImage, `gallery${i}.jpg`);
  }

  const response = await upload;

  assert.equal(response.status, 201);
  assert.equal(response.body.images.galleryImages.length, 5);
  assert.equal(cloud.upload.mock.callCount(), 5);
});

test("Accept maximum seven images per request", async (t) => {
  const cloud = mockCloudinary(t);

  const upload = uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach("founderPhoto", pngImage, "founder.png");

  for (let i = 1; i <= 5; i++) {
    upload.attach("gallery", jpegImage, `gallery${i}.jpg`);
  }

  const response = await upload;

  assert.equal(response.status, 201);
  assert.equal(response.body.images.galleryImages.length, 5);
  assert.equal(cloud.upload.mock.callCount(), 7);
});

// Authentication tests

test("Reject image upload without authentication", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await request(app)
    .post("/api/upload")
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject image upload with invalid token", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await request(app)
    .post("/api/upload")
    .set("Authorization", "Bearer invalid-token")
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 401);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject image upload with expired token", async (t) => {
  const cloud = mockCloudinary(t);

  const expiredToken = jwt.sign(
    { userId },
    testSecret,
    {
      algorithm: "HS256",
      expiresIn: -60
    }
  );

  const response = await request(app)
    .post("/api/upload")
    .set("Authorization", `Bearer ${expiredToken}`)
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 401);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

// Invalid file type tests

const invalidFiles = [
  {
    name: "PDF",
    filename: "document.pdf",
    contentType: "application/pdf"
  },
  {
    name: "text",
    filename: "document.txt",
    contentType: "text/plain"
  },
  {
    name: "GIF",
    filename: "animation.gif",
    contentType: "image/gif"
  },
  {
    name: "SVG",
    filename: "logo.svg",
    contentType: "image/svg+xml"
  }
];

for (const file of invalidFiles) {
  test(`Reject ${file.name} file upload`, async (t) => {
    const cloud = mockCloudinary(t);

    const response = await uploadRequest()
      .attach("logo", Buffer.from("Test file content"), {
        filename: file.filename,
        contentType: file.contentType
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);

    assert.equal(
      response.body.message,
      "Only JPG, JPEG, PNG and WebP images are allowed"
    );

    assert.equal(cloud.upload.mock.callCount(), 0);
  });
}

// Image content validation tests

test("Reject corrupted JPEG image", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach(
      "logo",
      Buffer.from("This is not a valid image"),
      "corrupted.jpg"
    );

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Invalid, corrupted or unsupported image"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject empty image buffer", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", Buffer.alloc(0), "empty.jpg");

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject image with mismatched MIME type", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", pngImage, {
      filename: "fake.jpg",
      contentType: "image/jpeg"
    });

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Invalid, corrupted or unsupported image"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject unsupported image disguised as JPEG", async (t) => {
  const cloud = mockCloudinary(t);

  const gifImage = await sharp(pngImage)
    .gif()
    .toBuffer();

  const response = await uploadRequest()
    .attach("logo", gifImage, {
      filename: "fake.jpg",
      contentType: "image/jpeg"
    });

  assert.equal(response.status, 400);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

// File size and count tests

test("Reject image exceeding five MB", async (t) => {
  const cloud = mockCloudinary(t);

  const largeImage = Buffer.alloc(
    5 * 1024 * 1024 + 1
  );

  const response = await uploadRequest()
    .attach("logo", largeImage, "large.jpg");

  assert.equal(response.status, 413);

  assert.equal(
    response.body.message,
    "Each image must be within the 5 MB limit"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject multiple logos", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo1.jpg")
    .attach("logo", pngImage, "logo2.png");

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Unexpected file field or too many images"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject multiple founder photos", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("founderPhoto", jpegImage, "founder1.jpg")
    .attach("founderPhoto", pngImage, "founder2.png");

  assert.equal(response.status, 400);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject more than five gallery images", async (t) => {
  const cloud = mockCloudinary(t);

  const upload = uploadRequest();

  for (let i = 1; i <= 6; i++) {
    upload.attach("gallery", jpegImage, `gallery${i}.jpg`);
  }

  const response = await upload;

  assert.equal(response.status, 400);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject more than seven total images", async (t) => {
  const cloud = mockCloudinary(t);

  const upload = uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach("founderPhoto", pngImage, "founder.png");

  for (let i = 1; i <= 6; i++) {
    upload.attach("gallery", jpegImage, `gallery${i}.jpg`);
  }

  const response = await upload;

  assert.equal(response.status, 400);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject unknown upload field", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("unknownField", jpegImage, "logo.jpg");

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Unexpected file field or too many images"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject request without images", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest().send({});

  assert.equal(response.status, 400);

  assert.equal(
    response.body.message,
    "Please upload at least one image"
  );

  assert.equal(cloud.upload.mock.callCount(), 0);
});

test("Reject unexpected text fields", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .field("companyName", "Apex Hospital")
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 400);
  assert.equal(cloud.upload.mock.callCount(), 0);
});

// Image processing tests

test("Resize large image within 2000 pixels", async (t) => {
  const cloud = mockCloudinary(t);

  const largeImage = await sharp({
    create: {
      width: 3000,
      height: 1500,
      channels: 3,
      background: "blue"
    }
  })
    .jpeg()
    .toBuffer();

  const response = await uploadRequest()
    .attach("logo", largeImage, "large.jpg");

  assert.equal(response.status, 201);

  const metadata = await sharp(
    cloud.uploadedBuffers[0]
  ).metadata();

  assert.equal(metadata.width, 2000);
  assert.equal(metadata.height, 1000);
});

test("Preserve dimensions of small image", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "small.jpg");

  assert.equal(response.status, 201);

  const metadata = await sharp(
    cloud.uploadedBuffers[0]
  ).metadata();

  assert.equal(metadata.width, 100);
  assert.equal(metadata.height, 100);
});

test("Verify Cloudinary upload configuration", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 201);

  const settings = cloud.upload.mock.calls[0].arguments[0];

  assert.equal(settings.folder, "clickngo/business-images");
  assert.equal(settings.resource_type, "image");
  assert.equal(settings.overwrite, false);

  assert.deepEqual(
    settings.allowed_formats,
    ["jpg", "png", "webp"]
  );
});

// Cloudinary error handling tests

test("Handle Cloudinary upload failure", async (t) => {
  const cloud = mockCloudinary(t, {
    failAt: 1
  });

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 502);
  assert.equal(response.body.success, false);

  assert.equal(
    response.body.message,
    "Image upload failed. Please try again"
  );

  assert.equal(cloud.destroy.mock.callCount(), 0);
});

test("Handle empty Cloudinary result", async (t) => {
  mockCloudinary(t, {
    emptyResultAt: 1
  });

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 502);
  assert.equal(response.body.success, false);
});

test("Handle Cloudinary stream error", async (t) => {
  mockCloudinary(t, {
    streamErrorAt: 1
  });

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg");

  assert.equal(response.status, 502);
  assert.equal(response.body.success, false);
});

test("Clean up logo when founder upload fails", async (t) => {
  const cloud = mockCloudinary(t, {
    failAt: 2
  });

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach("founderPhoto", pngImage, "founder.png");

  assert.equal(response.status, 502);

  assert.deepEqual(
    cloud.destroyedIds,
    ["test-image-1"]
  );
});

test("Clean up previously uploaded gallery images", async (t) => {
  const cloud = mockCloudinary(t, {
    failAt: 3
  });

  const response = await uploadRequest()
    .attach("gallery", jpegImage, "gallery1.jpg")
    .attach("gallery", pngImage, "gallery2.png")
    .attach("gallery", webpImage, "gallery3.webp");

  assert.equal(response.status, 502);

  assert.deepEqual(
    cloud.destroyedIds,
    ["test-image-1", "test-image-2"]
  );
});

test("Clean up uploaded image when next image is corrupt", async (t) => {
  const cloud = mockCloudinary(t);

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach(
      "founderPhoto",
      Buffer.from("Invalid image"),
      "founder.jpg"
    );

  assert.equal(response.status, 400);

  assert.deepEqual(
    cloud.destroyedIds,
    ["test-image-1"]
  );
});

test("Handle Cloudinary cleanup failure", async (t) => {
  const cloud = mockCloudinary(t, {
    failAt: 2,
    cleanupFailure: true
  });

  const response = await uploadRequest()
    .attach("logo", jpegImage, "logo.jpg")
    .attach("founderPhoto", pngImage, "founder.png");

  assert.equal(response.status, 502);

  assert.equal(
    response.body.message,
    "Image upload failed. Please try again"
  );

  assert.equal(cloud.destroy.mock.callCount(), 1);
});