// The three states a client's website can be in
export const siteState = (website) => {
  if (!website.isPaid) return "draft";

  return website.isPublished ? "live" : "offline";
};

export const stateNames = {
  live: "Live",
  draft: "Not published"
};
