export const mailLink = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;
