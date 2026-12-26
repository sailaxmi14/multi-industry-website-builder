import { toast } from "react-toastify";

// ₹1,999/-
export const formatPrice = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}/-`;

export const formatNumber = (value) =>
  Number(value || 0).toLocaleString("en-IN");

export const plural = (count, word, words = `${word}s`) =>
  `${formatNumber(count)} ${count === 1 ? word : words}`;

const formatWith = (options) => (value) =>
  value ? new Date(value).toLocaleString("en-IN", options) : "";

export const formatDate = formatWith({
  day: "numeric", month: "short", year: "numeric"
});

const formatWeekday = formatWith({ weekday: "short" });

// Fri, 25 Dec 2026
export const formatDay = (value) =>
  `${formatWeekday(value)}, ${formatDate(value)}`;

export const formatDateTime = formatWith({
  day: "numeric", month: "short", year: "numeric",
  hour: "numeric", minute: "2-digit"
});

// "5 min ago", "3 h ago", "2 days ago", then the date
export const timeAgo = (value) => {
  const minutes = Math.floor((Date.now() - new Date(value)) / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)} h ago`;
  if (minutes < 60 * 24 * 7) {
    return `${plural(Math.floor(minutes / 60 / 24), "day")} ago`;
  }

  return formatDate(value);
};

export const siteUrl = (slug) =>
  `${window.location.origin}/site/${encodeURIComponent(slug)}`;

// The same address without https://, for showing on the page
export const siteAddress = (slug) =>
  siteUrl(slug).replace(/^https?:\/\//, "");

export const copyText = async (text, message) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
  } catch {
    toast.error("Could not copy. Please select the text and copy it.");
  }
};

export const copyLink = (slug) =>
  copyText(siteUrl(slug), "Website link copied.");
