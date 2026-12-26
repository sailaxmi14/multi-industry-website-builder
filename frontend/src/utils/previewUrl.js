const previews = new WeakMap();

// Thumbnail address for a newly chosen file or an already uploaded image.
// Each file gets one address, reused for as long as the file is in the form.
export const previewUrl = (image) => {
  const file = image?.file || image;

  if (file instanceof File) {
    if (!previews.has(file)) {
      previews.set(file, URL.createObjectURL(file));
    }

    return previews.get(file);
  }

  return typeof image === "string" ? image : image?.url || "";
};

const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

// Returns a message when the file cannot be used, otherwise ""
export const imageProblem = (file) => {
  if (!allowedTypes.includes(file.type)) {
    return `${file.name}: please choose a PNG, JPG or WebP image.`;
  }

  if (file.size === 0) return `${file.name} is empty.`;

  if (file.size > 5 * 1024 * 1024) {
    return `${file.name} is larger than 5 MB.`;
  }

  return "";
};
