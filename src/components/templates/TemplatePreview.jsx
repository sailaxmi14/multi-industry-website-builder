
import BasicTemplate from "./previews/BasicTemplate";
import StandardTemplate from "./previews/StandardTemplate";
import ProfessionalTemplate from "./previews/ProfessionalTemplate";
import PremiumTemplate from "./previews/PremiumTemplate";

function TemplatePreview({ plan, theme, business, onClose }) {
  if (!plan || !theme) {
    return null;
  }

  // Use actual business information or fallback preview data.
  const previewBusiness = business || {
    companyInfo: {
      companyName: "Your Business Name",
      tagline: theme.heroDescription,
      aboutCompany:
        "We are committed to providing excellent services and delivering quality solutions."
    },
    brandingFounder: {
      founderName: "Founder Name",
      founderBio:
        "Our founder is passionate about quality and customer satisfaction.",
      founderPhoto: null
    },
    servicesPortfolio: {
      services: [
        {
          title: "Professional Services",
          description:
            "We provide professional services to our customers."
        }
      ],
      portfolio: [],
      gallery: []
    },
    businessStats: {
      totalProjects: 0,
      totalClients: 0,
      yearsOfExperience: 0,
      achievements: ""
    },
    reviewsTestimonials: {
      reviews: []
    },
    contactDetails: {
      phone: "",
      email: "",
      address: "",
      website: "",
      googleMapLink: "",
      socialLinks: {}
    }
  };

  const renderTemplate = () => {
    switch (plan.id) {
      case "basic":
        return (
          <BasicTemplate
            business={previewBusiness}
            theme={theme}
          />
        );

      case "standard":
        return (
          <StandardTemplate
            business={previewBusiness}
            theme={theme}
          />
        );

      case "professional":
        return (
          <ProfessionalTemplate
            business={previewBusiness}
            theme={theme}
          />
        );

      case "premium":
        return (
          <PremiumTemplate
            business={previewBusiness}
            theme={theme}
          />
        );

      default:
        return (
          <div className="alert alert-warning m-3">
            Template not available.
          </div>
        );
    }
  };

  return (
    <div className="template-preview-overlay">
      <div className="template-preview-modal">

        {/* Preview Header */}
        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{
            backgroundColor: theme.primaryColor,
            color: "#ffffff"
          }}
        >
          <div>
            <h4 className="mb-0">
              {plan.name} Website Preview
            </h4>

            <small>
              {theme.name} Industry - ₹
              {Number(plan.price || 0).toLocaleString("en-IN")}
            </small>
          </div>

          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
            aria-label="Close preview"
          />
        </div>

        {/* Selected Website Template */}
        <div className="template-preview-content">
          {renderTemplate()}
        </div>

        {/* Preview Footer */}
        <div className="text-end p-3 border-top bg-white">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}

export default TemplatePreview;
