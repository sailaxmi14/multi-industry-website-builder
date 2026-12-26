// What a client can change beside the colours. Every font here is already
// loaded by index.html, so a website never waits for another one.
export const siteFonts = {
  modern: {
    name: "Modern",
    heading: "'Space Grotesk', Arial, sans-serif",
    body: "Inter, Arial, sans-serif",
    weight: 600,
    spacing: "-0.035em"
  },
  friendly: {
    name: "Friendly",
    heading: "'Nunito Sans', Arial, sans-serif",
    body: "'Nunito Sans', Arial, sans-serif",
    weight: 800,
    spacing: "-0.025em"
  },
  elegant: {
    name: "Elegant",
    heading: "'Playfair Display', Georgia, serif",
    body: "Inter, Arial, sans-serif",
    weight: 600,
    spacing: "-0.015em"
  },
  classic: {
    name: "Classic",
    heading: "Lora, Georgia, serif",
    body: "'Nunito Sans', Arial, sans-serif",
    weight: 700,
    spacing: "-0.02em"
  },
  strong: {
    name: "Strong",
    heading: "'Bricolage Grotesque', Arial, sans-serif",
    body: "Inter, Arial, sans-serif",
    weight: 800,
    spacing: "-0.03em"
  }
};

// radius: cards and pictures. The buttons, form fields and special shapes of
// each industry follow in assets/styles/templates/corners.css.
export const siteCorners = {
  sharp: { name: "Sharp", radius: "0px" },
  soft: { name: "Soft", radius: "12px" },
  round: { name: "Round", radius: "32px" }
};
