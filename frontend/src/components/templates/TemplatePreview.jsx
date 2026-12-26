import BasicTemplate from "./previews/BasicTemplate";
import PremiumTemplate from "./previews/PremiumTemplate";
import ProfessionalTemplate from "./previews/ProfessionalTemplate";
import StandardTemplate from "./previews/StandardTemplate";

const templates = {
  Basic: BasicTemplate,
  Standard: StandardTemplate,
  Professional: ProfessionalTemplate,
  Premium: PremiumTemplate
};

// Draws the website for a tier. Used by the live page, the example websites,
// the preview window and the small picture on each template card.
//
//   business, theme: the saved details and the result of buildTheme()
//   showMap, animated: switched off for small pictures
function TemplatePreview({ planName, ...props }) {
  if (!Object.hasOwn(templates, planName)) {
    return <p className="p-4">This template is not available.</p>;
  }

  const Template = templates[planName];

  return <Template {...props} />;
}

export default TemplatePreview;
