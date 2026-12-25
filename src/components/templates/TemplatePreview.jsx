
// // // import BasicTemplate from "./previews/BasicTemplate";
// // // import StandardTemplate from "./previews/StandardTemplate";
// // // import ProfessionalTemplate from "./previews/ProfessionalTemplate";
// // // import PremiumTemplate from "./previews/PremiumTemplate";

// // // function TemplatePreview({ plan, theme, business, onClose }) {
// // //   if (!plan || !theme) {
// // //     return null;
// // //   }

// // //   // Use actual business information or fallback preview data.
// // //   const previewBusiness = business || {
// // //     companyInfo: {
// // //       companyName: "Your Business Name",
// // //       tagline: theme.heroDescription,
// // //       aboutCompany:
// // //         "We are committed to providing excellent services and delivering quality solutions."
// // //     },
// // //     brandingFounder: {
// // //       founderName: "Founder Name",
// // //       founderBio:
// // //         "Our founder is passionate about quality and customer satisfaction.",
// // //       founderPhoto: null
// // //     },
// // //     servicesPortfolio: {
// // //       services: [
// // //         {
// // //           title: "Professional Services",
// // //           description:
// // //             "We provide professional services to our customers."
// // //         }
// // //       ],
// // //       portfolio: [],
// // //       gallery: []
// // //     },
// // //     businessStats: {
// // //       totalProjects: 0,
// // //       totalClients: 0,
// // //       yearsOfExperience: 0,
// // //       achievements: ""
// // //     },
// // //     reviewsTestimonials: {
// // //       reviews: []
// // //     },
// // //     contactDetails: {
// // //       phone: "",
// // //       email: "",
// // //       address: "",
// // //       website: "",
// // //       googleMapLink: "",
// // //       socialLinks: {}
// // //     }
// // //   };

// // //   const renderTemplate = () => {
// // //     switch (plan.id) {
// // //       case "basic":
// // //         return (
// // //           <BasicTemplate
// // //             business={previewBusiness}
// // //             theme={theme}
// // //           />
// // //         );

// // //       case "standard":
// // //         return (
// // //           <StandardTemplate
// // //             business={previewBusiness}
// // //             theme={theme}
// // //           />
// // //         );

// // //       case "professional":
// // //         return (
// // //           <ProfessionalTemplate
// // //             business={previewBusiness}
// // //             theme={theme}
// // //           />
// // //         );

// // //       case "premium":
// // //         return (
// // //           <PremiumTemplate
// // //             business={previewBusiness}
// // //             theme={theme}
// // //           />
// // //         );

// // //       default:
// // //         return (
// // //           <div className="alert alert-warning m-3">
// // //             Template not available.
// // //           </div>
// // //         );
// // //     }
// // //   };

// // //   return (
// // //     <div className="template-preview-overlay">
// // //       <div className="template-preview-modal">

// // //         {/* Preview Header */}
// // //         <div
// // //           className="d-flex justify-content-between align-items-center p-3"
// // //           style={{
// // //             backgroundColor: theme.primaryColor,
// // //             color: "#ffffff"
// // //           }}
// // //         >
// // //           <div>
// // //             <h4 className="mb-0">
// // //               {plan.name} Website Preview
// // //             </h4>

// // //             <small>
// // //               {theme.name} Industry - ₹
// // //               {Number(plan.price || 0).toLocaleString("en-IN")}
// // //             </small>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className="btn-close btn-close-white"
// // //             onClick={onClose}
// // //             aria-label="Close preview"
// // //           />
// // //         </div>

// // //         {/* Selected Website Template */}
// // //         <div className="template-preview-content">
// // //           {renderTemplate()}
// // //         </div>

// // //         {/* Preview Footer */}
// // //         <div className="text-end p-3 border-top bg-white">
// // //           <button
// // //             type="button"
// // //             className="btn btn-secondary"
// // //             onClick={onClose}
// // //           >
// // //             Close Preview
// // //           </button>
// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default TemplatePreview;

// // import BasicTemplate from "./previews/BasicTemplate";
// // import StandardTemplate from "./previews/StandardTemplate";
// // import ProfessionalTemplate from "./previews/ProfessionalTemplate";
// // import PremiumTemplate from "./previews/PremiumTemplate";

// // function TemplatePreview({
// //   plan,
// //   theme,
// //   business,
// //   onClose,
// //   onSelect,
// // }) {
// //   if (!plan || !theme) return null;

// //   const previewComponents = {
// //     basic: BasicTemplate,
// //     standard: StandardTemplate,
// //     professional: ProfessionalTemplate,
// //     premium: PremiumTemplate,
// //   };

// //   const PreviewComponent = previewComponents[plan.id];

// //   if (!PreviewComponent) return null;

// //   return (
// //     <div
// //       className="builder-preview-overlay"
// //       onMouseDown={(event) => {
// //         if (event.target === event.currentTarget) {
// //           onClose?.();
// //         }
// //       }}
// //     >
// //       <div
// //         className="builder-preview-window"
// //         role="dialog"
// //         aria-modal="true"
// //         aria-label={`${plan.name} website preview`}
// //       >
// //         {/* PREVIEW TOOLBAR */}
// //         <header className="builder-preview-toolbar">

// //           <div className="builder-preview-title">
// //             <div className="builder-preview-icon">
// //               <i className="bi bi-window-stack" />
// //             </div>

// //             <div>
// //               <strong>{plan.name} Preview</strong>
// //               <span>Live website design preview</span>
// //             </div>
// //           </div>

// //           <div className="builder-preview-toolbar-actions">

// //             <span className="builder-preview-device">
// //               <i className="bi bi-display" />
// //               Desktop preview
// //             </span>

// //             <button
// //               type="button"
// //               className="builder-preview-close"
// //               onClick={onClose}
// //               aria-label="Close preview"
// //             >
// //               <i className="bi bi-x-lg" />
// //             </button>

// //           </div>

// //         </header>

// //         {/* WEBSITE PREVIEW */}
// //         <div className="builder-preview-viewport">
// //           <div className="builder-preview-site">

// //             <PreviewComponent
// //               business={business}
// //               theme={theme}
// //             />

// //           </div>
// //         </div>

// //         {/* PREVIEW FOOTER */}
// //         <footer className="builder-preview-footer">

// //           <div>
// //             <span className="builder-preview-price-label">
// //               PACKAGE PRICE
// //             </span>

// //             <strong>
// //               ₹{Number(plan.price).toLocaleString("en-IN")}
// //             </strong>
// //           </div>

// //           <div className="builder-preview-footer-actions">

// //             <button
// //               type="button"
// //               className="builder-preview-back"
// //               onClick={onClose}
// //             >
// //               Back to packages
// //             </button>

// //             <button
// //               type="button"
// //               className="builder-preview-choose"
// //               onClick={() => onSelect?.(plan)}
// //             >
// //               Choose this package
// //               <i className="bi bi-arrow-right" />
// //             </button>

// //           </div>

// //         </footer>
// //       </div>
// //     </div>
// //   );
// // }

// // export default TemplatePreview;


// import BasicTemplate from "./previews/BasicTemplate";
// import StandardTemplate from "./previews/StandardTemplate";
// import ProfessionalTemplate from "./previews/ProfessionalTemplate";
// import PremiumTemplate from "./previews/PremiumTemplate";

// function TemplatePreview({ plan, theme, business, onClose }) {
//   if (!plan || !theme) return null;

//   const previewBusiness = business || {
//     companyInfo: {
//       companyName: "Your Business Name",
//       tagline: theme.heroDescription || "Building better experiences",
//       aboutCompany:
//         "We are committed to delivering quality, innovation and excellent customer experiences."
//     },
//     brandingFounder: {
//       founderName: "Founder Name",
//       founderBio:
//         "Our founder believes in creating meaningful experiences through quality and dedication.",
//       founderPhoto: null
//     },
//     servicesPortfolio: {
//       services: [
//         {
//           title: "Our Services",
//           description:
//             "We provide reliable and professional solutions tailored to your needs."
//         }
//       ],
//       portfolio: [],
//       gallery: []
//     },
//     businessStats: {
//       totalProjects: 120,
//       totalClients: 85,
//       yearsOfExperience: 8,
//       achievements: ""
//     },
//     reviewsTestimonials: {
//       reviews: []
//     },
//     contactDetails: {
//       phone: "",
//       email: "",
//       address: "",
//       website: "",
//       googleMapLink: "",
//       socialLinks: {}
//     }
//   };

//   const templates = {
//     basic: BasicTemplate,
//     standard: StandardTemplate,
//     professional: ProfessionalTemplate,
//     premium: PremiumTemplate
//   };

//   const SelectedTemplate = templates[plan.id];

//   return (
//     <div className="template-preview-overlay">
//       <div
//         className="template-preview-modal"
//         role="dialog"
//         aria-modal="true"
//         aria-label={`${plan.name} website preview`}
//       >
//         <header className="template-preview-header">
//           <div>
//             <h4>{plan.name} Website Preview</h4>
//             <p>
//               {theme.name} · ₹
//               {Number(plan.price || 0).toLocaleString("en-IN")}
//             </p>
//           </div>

//           <button
//             type="button"
//             className="template-preview-close"
//             onClick={onClose}
//             aria-label="Close preview"
//           >
//             &times;
//           </button>
//         </header>

//         <main className="template-preview-content">
//           {SelectedTemplate ? (
//             <SelectedTemplate
//               business={previewBusiness}
//               theme={theme}
//             />
//           ) : (
//             <div className="alert alert-warning m-4">
//               This template is not available.
//             </div>
//           )}
//         </main>

//         <footer className="template-preview-footer">
//           <button
//             type="button"
//             className="btn btn-secondary"
//             onClick={onClose}
//           >
//             Close Preview
//           </button>
//         </footer>
//       </div>
//     </div>
//   );
// }

// export default TemplatePreview;

import BasicTemplate from "./previews/BasicTemplate";
import StandardTemplate from "./previews/StandardTemplate";
import ProfessionalTemplate from "./previews/ProfessionalTemplate";
import PremiumTemplate from "./previews/PremiumTemplate";
import templateDesigns from "../../data/templateDesigns";

function TemplatePreview({ plan, theme, business, onClose }) {
  if (!plan || !theme) return null;

  const design = templateDesigns[plan.id] || templateDesigns.basic;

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
          description: "We provide professional services to our customers."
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

  const templateProps = {
    business: previewBusiness,
    theme,
    design
  };

  const renderTemplate = () => {
    switch (plan.id) {
      case "basic":
        return <BasicTemplate {...templateProps} />;

      case "standard":
        return <StandardTemplate {...templateProps} />;

      case "professional":
        return <ProfessionalTemplate {...templateProps} />;

      case "premium":
        return <PremiumTemplate {...templateProps} />;

      default:
        return (
          <div className="alert alert-warning m-3">
            Template not available.
          </div>
        );
    }
  };

  return (
    <div
      className="template-preview-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        className="template-preview-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${plan.name || "Website"} preview`}
      >

        <div
          className="d-flex justify-content-between align-items-center p-3"
          style={{
            backgroundColor: design?.navbar || "#222222",
            color: design?.navbarText || "#ffffff"
          }}
        >
          <div>
            <h4 className="mb-0">
              {plan.name} Website Preview
            </h4>

            <small>
              {design?.name} Design - ₹
              {Number(plan.price || 0).toLocaleString("en-IN")}
            </small>
          </div>

          <button
            type="button"
            className={`btn-close ${design.navbarText === "#FFFFFF" ? "btn-close-white" : ""}`}
            onClick={onClose}
            aria-label="Close preview"
          />
        </div>

        <div className="template-preview-content">
          {renderTemplate()}
        </div>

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
