import { uploadBusinessImages } from "./uploadService";

const PER_REQUEST = 5;

// Pictures already uploaded, so trying again does not upload them twice
const uploaded = new WeakMap();

const isNew = (image) => image instanceof File && !uploaded.has(image);

const toUrl = (image) => {
  if (!(image instanceof File)) return image;

  if (!uploaded.has(image)) {
    throw new Error("A picture did not upload. Please try again.");
  }

  return uploaded.get(image);
};

const withUrls = (entries) =>
  entries.map((entry) => ({ ...entry, imageUrl: toUrl(entry.imageUrl) }));

// Uploads one newly chosen picture and returns its web address
export async function uploadPhoto(file) {
  if (isNew(file)) {
    const { galleryImages } = await uploadBusinessImages({ gallery: [file] });

    if (galleryImages?.[0]) uploaded.set(file, galleryImages[0]);
  }

  return toUrl(file);
}

// Uploads every newly chosen picture of the form and returns the same form
// with web addresses in their place.
export async function uploadFormImages(data) {
  const { brandingFounder: branding, servicesPortfolio: work } = data;

  const logo = isNew(branding.logo) ? branding.logo : null;
  const founderPhoto = isNew(branding.founderPhoto) ? branding.founderPhoto : null;

  const others = [
    ...work.gallery.map(({ file }) => file),
    ...work.services.map(({ imageUrl }) => imageUrl),
    ...work.portfolio.map(({ imageUrl }) => imageUrl)
  ].filter(isNew);

  // The logo and founder's photo travel with the first five others
  for (
    let start = 0;
    start < others.length || (start === 0 && (logo || founderPhoto));
    start += PER_REQUEST
  ) {
    const batch = others.slice(start, start + PER_REQUEST);
    const isFirst = start === 0;

    const images = await uploadBusinessImages({
      logo: isFirst ? logo : null,
      founderPhoto: isFirst ? founderPhoto : null,
      gallery: batch
    });

    if (isFirst && logo && images.logoUrl) uploaded.set(logo, images.logoUrl);

    if (isFirst && founderPhoto && images.founderPhotoUrl) {
      uploaded.set(founderPhoto, images.founderPhotoUrl);
    }

    batch.forEach((file, index) => {
      const url = images.galleryImages?.[index];

      if (url) uploaded.set(file, url);
    });
  }

  return {
    ...data,
    brandingFounder: {
      ...branding,
      logo: toUrl(branding.logo),
      founderPhoto: toUrl(branding.founderPhoto)
    },
    servicesPortfolio: {
      services: withUrls(work.services),
      portfolio: withUrls(work.portfolio),
      gallery: work.gallery.map(({ id, file, url }) => ({
        id,
        url: file ? toUrl(file) : url
      }))
    }
  };
}
