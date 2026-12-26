import exampleSites from "../../data/exampleSites.js";
import { buildTheme } from "../../utils/theme.js";

export const defaultExampleKey = "it";

const labels = {
  hospital: "Hospital",
  it: "IT & Software",
  "real-estate": "Real Estate",
  restaurant: "Restaurant"
};

// The four example businesses, ready to draw with any template
const examples = Object.entries(exampleSites).map(([industry, example]) => ({
  industry,
  key: example.key,
  slug: example.slug,
  label: labels[example.key],
  name: example.business.companyInfo.companyName,
  logo: example.business.brandingFounder.logo,
  business: example.business,
  theme: buildTheme(industry)
}));

export default examples;

export const siteAddress = (slug) => `${window.location.host}/site/${slug}`;
