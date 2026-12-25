import templateDesigns from "../../data/templateDesigns";



// // function TemplateCard({ plan, theme, onPreview, onSelect, isSelected }) {
// //   const planId = String(plan.id || "").toLowerCase();

// //   const designs = {
// //     basic: {
// //       label: "Clean & Simple",
// //       hero: "Simple websites. Strong impressions.",
// //       sections: ["About us", "Our services", "Contact"],
// //       style: "basic"
// //     },
// //     standard: {
// //       label: "Modern Business",
// //       hero: "Grow your business online.",
// //       sections: ["Our story", "What we offer", "Our team"],
// //       style: "standard"
// //     },
// //     professional: {
// //       label: "Professional",
// //       hero: "A better experience starts here.",
// //       sections: ["Our expertise", "Projects", "Testimonials"],
// //       style: "professional"
// //     },
// //     premium: {
// //       label: "Premium Experience",
// //       hero: "Make your brand unforgettable.",
// //       sections: ["Discover", "Our collection", "Get in touch"],
// //       style: "premium"
// //     }
// //   };

// //   const design = designs[planId] || designs.basic;

// //   const price = Number(plan.price || 0).toLocaleString("en-IN");

// //   return (
// //     <article
// //       className={`template-card-new ${isSelected ? "selected" : ""}`}
// //     >
// //       <div className={`template-browser-preview preview-${cardDesign.style}`}>
// //         <div className="browser-topbar">
// //           <div className="browser-dots">
// //             <span />
// //             <span />
// //             <span />
// //           </div>
// //           <div className="browser-address">yourwebsite.com</div>
// //         </div>

// //         <div className="mini-website">
// //           <div className="mini-navbar">
// //             <strong>{theme.icon} BRAND</strong>
// //             <div className="mini-nav-links">
// //               <span />
// //               <span />
// //               <span />
// //             </div>
// //           </div>

// //           <div
// //             className="mini-hero"
// //             style={{
// //               background: theme.heroGradient || theme.primaryColor
// //             }}
// //           >
// //             <div className="mini-hero-content">
// //               <span className="mini-eyebrow">WELCOME</span>
// //               <h3>{cardDesign.hero}</h3>
// //               <div className="mini-hero-button">Explore More</div>
// //             </div>
// //             <div className="mini-hero-visual">
// //               <div className="mini-image-shape">
// //                 {theme.icon}
// //               </div>
// //             </div>
// //           </div>

// //           <div className="mini-content">
// //             <div className="mini-section-heading">
// //               <span>DISCOVER MORE</span>
// //               <strong>{cardDesign.sections[0]}</strong>
// //             </div>

// //             <div className="mini-service-grid">
// //               {cardDesign.sections.map((section, index) => (
// //                 <div className="mini-service" key={section}>
// //                   <div className="mini-service-icon">
// //                     {index + 1}
// //                   </div>
// //                   <span>{section}</span>
// //                   <i />
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         <div className="preview-overlay-label">
// //           Website Preview
// //         </div>
// //       </div>

// //       <div className="template-card-information">
// //         <div className="template-card-topline">
// //           <span className="template-plan-label">
// //             {cardDesign.label}
// //           </span>

// //           {isSelected && (
// //             <span className="template-selected-label">
// //               ✓ Selected
// //             </span>
// //           )}
// //         </div>

// //         <h3>{plan.name}</h3>

// //         <p className="template-card-description">
// //           {plan.description}
// //         </p>

// //         <div className="template-card-price">
// //           <span>₹{price}</span>
// //           <small>One-time package</small>
// //         </div>

// //         <div className="template-card-features">
// //           <strong>What's included</strong>

// //           <ul>
// //             {(plan.features || []).slice(0, 4).map((feature, index) => (
// //               <li key={index}>
// //                 <span>✓</span>
// //                 {feature}
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         <div className="template-card-actions">
// //           <button
// //             type="button"
// //             className="template-preview-button"
// //             onClick={onPreview}
// //           >
// //             Preview Website
// //           </button>

// //           <button
// //             type="button"
// //             className={`template-select-button ${
// //               isSelected ? "active" : ""
// //             }`}
// //             onClick={onSelect}
// //           >
// //             {isSelected ? "Selected ✓" : "Choose This Plan"}
// //           </button>
// //         </div>
// //       </div>
// //     </article>
// //   );
// // }

// // export default TemplateCard;


// function TemplateCard({ plan, theme, design, onPreview, onSelect, isSelected }) {
//   if (!design) return null;

//   return (
//     <div className="col-lg-3 col-md-6 mb-4">
//       <div
//         className="card h-100 overflow-hidden"
//         style={{
//           background: cardDesign.background,
//           color: cardDesign.text,
//           border: isSelected
//             ? `3px solid ${cardDesign.primary}`
//             : "1px solid #e5e5e5",
//           borderRadius: cardDesign.radius,
//           boxShadow: "0 8px 25px rgba(0,0,0,0.09)"
//         }}
//       >
//         {/* Mini Website Preview */}
//         <div
//           style={{
//             background: cardDesign.surface,
//             borderBottom: `4px solid ${cardDesign.primary}`,
//             minHeight: "190px"
//           }}
//         >
//           {/* Different navbar for each plan */}
//           <div
//             style={{
//               background: cardDesign.navbar,
//               color: cardDesign.navbarText,
//               padding: "13px 12px",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               fontFamily: cardDesign.font,
//               borderBottom: `1px solid ${cardDesign.accent}`
//             }}
//           >
//             <strong style={{ fontSize: "13px" }}>
//               {plan.id === "premium"
//                 ? "LUXE."
//                 : plan.id === "professional"
//                 ? "CORPORATE"
//                 : plan.id === "standard"
//                 ? "NEXUS"
//                 : "YourBrand"}
//             </strong>

//             <span style={{ fontSize: "9px" }}>
//               {plan.id === "basic"
//                 ? "HOME  ABOUT  CONTACT"
//                 : plan.id === "standard"
//                 ? "HOME  SERVICES  ABOUT  ☰"
//                 : plan.id === "professional"
//                 ? "HOME  ABOUT  PROJECTS  CONTACT"
//                 : "HOME   COLLECTION   ABOUT   CONTACT"}
//             </span>
//           </div>

//           {/* Different hero design */}
//           <div
//             style={{
//               padding: plan.id === "premium" ? "30px 16px" : "24px 16px",
//               background:
//                 plan.id === "basic"
//                   ? cardDesign.secondary
//                   : plan.id === "standard"
//                   ? `linear-gradient(120deg, ${cardDesign.secondary}, ${cardDesign.primary})`
//                   : plan.id === "professional"
//                   ? cardDesign.secondary
//                   : cardDesign.background,
//               color: cardDesign.text,
//               textAlign: plan.id === "professional" ? "left" : "center",
//               fontFamily: cardDesign.font
//             }}
//           >
//             <small
//               style={{
//                 color: cardDesign.primary,
//                 letterSpacing: "2px",
//                 fontSize: "8px"
//               }}
//             >
//               {cardDesign.name.toUpperCase()}
//             </small>

//             <h4
//               style={{
//                 fontSize: plan.id === "premium" ? "23px" : "19px",
//                 margin: "8px 0",
//                 fontWeight: "bold"
//               }}
//             >
//               {plan.id === "basic"
//                 ? "Simple. Clear. Better."
//                 : plan.id === "standard"
//                 ? "Build Your Future."
//                 : plan.id === "professional"
//                 ? "Excellence in Every Detail."
//                 : "An Experience Beyond Ordinary."}
//             </h4>

//             <div
//               style={{
//                 width: plan.id === "professional" ? "55px" : "35px",
//                 height: "3px",
//                 background: cardDesign.primary,
//                 margin: plan.id === "professional" ? "12px 0" : "12px auto"
//               }}
//             />

//             <button
//               type="button"
//               style={{
//                 background: cardDesign.primary,
//                 color: cardDesign.buttonText,
//                 border: "none",
//                 borderRadius: cardDesign.buttonRadius,
//                 padding: "7px 15px",
//                 fontSize: "9px",
//                 fontFamily: cardDesign.font
//               }}
//             >
//               Explore More
//             </button>
//           </div>

//           {/* Different section treatments */}
//           <div
//             style={{
//               display: "flex",
//               gap: "7px",
//               padding: "12px",
//               background: cardDesign.surface
//             }}
//           >
//             {[1, 2, 3].map((item) => (
//               <div
//                 key={item}
//                 style={{
//                   flex: 1,
//                   height: plan.id === "premium" ? "35px" : "25px",
//                   background: cardDesign.secondary,
//                   border: `1px solid ${cardDesign.accent}`,
//                   borderRadius: cardDesign.radius
//                 }}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Plan Information */}
//         <div className="card-body d-flex flex-column p-3">
//           <div className="d-flex justify-content-between align-items-center">
//             <span
//               style={{
//                 background: cardDesign.secondary,
//                 color: cardDesign.primary,
//                 padding: "5px 10px",
//                 borderRadius: cardDesign.buttonRadius,
//                 fontSize: "11px",
//                 fontWeight: "bold"
//               }}
//             >
//               {cardDesign.name}
//             </span>

//             {isSelected && (
//               <span style={{ color: cardDesign.primary, fontWeight: "bold" }}>
//                 ✓ Selected
//               </span>
//             )}
//           </div>

//           <h4
//             className="mt-3 fw-bold"
//             style={{ fontFamily: cardDesign.font, color: cardDesign.text }}
//           >
//             {plan.name}
//           </h4>

//           <h3 style={{ color: cardDesign.primary, fontWeight: "bold" }}>
//             ₹{Number(plan.price).toLocaleString("en-IN")}
//           </h3>

//           <p style={{ color: cardDesign.muted, fontSize: "14px" }}>
//             {plan.description}
//           </p>

//           <hr />

//           <strong style={{ fontSize: "14px" }}>Included Features</strong>

//           <ul className="list-unstyled mt-2">
//             {plan.features.slice(0, 5).map((feature, index) => (
//               <li key={index} className="mb-2" style={{ fontSize: "13px" }}>
//                 <span style={{ color: cardDesign.primary }}>✓ </span>
//                 {feature}
//               </li>
//             ))}
//           </ul>

//           <div className="mt-auto pt-3">
//             <button
//               type="button"
//               className="btn w-100 mb-2"
//               style={{
//                 background: cardDesign.secondary,
//                 color: cardDesign.primary,
//                 border: `1px solid ${cardDesign.primary}`,
//                 borderRadius: cardDesign.buttonRadius
//               }}
//               onClick={() => onPreview(plan)}
//             >
//               Preview Website
//             </button>

//             <button
//               type="button"
//               className="btn w-100"
//               style={{
//                 background: cardDesign.primary,
//                 color: cardDesign.buttonText,
//                 borderRadius: cardDesign.buttonRadius,
//                 border: "none"
//               }}
//               onClick={() => onSelect(plan)}
//             >
//               {isSelected ? "Selected" : "Choose This Plan"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default TemplateCard;

function TemplateCard({
  plan,
  theme,
  design,
  onPreview,
  onSelect,
  isSelected
}) {
  if (!plan) return null;

  const cardDesign = design || templateDesigns[plan.id] || templateDesigns.basic;
  const price = Number(plan.price || 0).toLocaleString("en-IN");

  return (
    <article
      className={`template-card-new ${isSelected ? "selected" : ""}`}
      style={{
        background: cardDesign.background,
        color: cardDesign.text,
        borderColor: isSelected ? cardDesign.primary : "#e5e5e5",
        borderRadius: cardDesign.radius
      }}
    >
      {/* Website Preview */}
      <div className="template-browser-preview">
        <div className="browser-topbar">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-address">yourwebsite.com</div>
        </div>

        <div
          className={`mini-website preview-${plan.id}`}
          style={{ background: cardDesign.background }}
        >
          {/* Navbar */}
          <div
            className="mini-navbar"
            style={{
              background: cardDesign.navbar,
              color: cardDesign.navbarText,
              borderBottom: `1px solid ${cardDesign.accent}`
            }}
          >
            <strong style={{ color: cardDesign.navbarText }}>
              {plan.id === "premium"
                ? "LUXE."
                : plan.id === "professional"
                ? "CORPORATE"
                : plan.id === "standard"
                ? "NEXUS"
                : "YourBrand"}
            </strong>

            <div className="mini-nav-links">
              <span style={{ background: cardDesign.accent }} />
              <span style={{ background: cardDesign.accent }} />
              <span style={{ background: cardDesign.accent }} />
            </div>
          </div>

          {/* Hero */}
          <div
            className="mini-hero"
            style={{
              background:
                plan.id === "basic"
                  ? cardDesign.secondary
                  : plan.id === "standard"
                  ? `linear-gradient(120deg, ${cardDesign.secondary}, ${cardDesign.primary})`
                  : plan.id === "professional"
                  ? cardDesign.secondary
                  : cardDesign.background,
              color: cardDesign.text
            }}
          >
            <div className="mini-hero-content">
              <span
                className="mini-eyebrow"
                style={{ color: cardDesign.primary }}
              >
                {cardDesign.name.toUpperCase()}
              </span>

              <h3
                style={{
                  color: plan.id === "premium" ? cardDesign.text :
                    plan.id === "professional" ? "#FFFFFF" :
                    plan.id === "standard" ? "#FFFFFF" : cardDesign.text
                }}
              >
                {plan.id === "basic"
                  ? "Simple. Clear. Better."
                  : plan.id === "standard"
                  ? "Build Your Future."
                  : plan.id === "professional"
                  ? "Excellence in Every Detail."
                  : "An Experience Beyond Ordinary."}
              </h3>

              <div
                className="mini-hero-button"
                style={{
                  background: cardDesign.primary,
                  color: cardDesign.buttonText
                }}
              >
                Explore More
              </div>
            </div>

            <div className="mini-hero-visual">
              <div
                className="mini-image-shape"
                style={{
                  background: cardDesign.primary,
                  borderColor: cardDesign.accent
                }}
              >
                {theme?.icon || "✦"}
              </div>
            </div>
          </div>

          {/* Content Preview */}
          <div
            className="mini-content"
            style={{ background: cardDesign.surface }}
          >
            <div className="mini-section-heading">
              <span>DISCOVER MORE</span>
              <strong style={{ color: cardDesign.text }}>
                {plan.id === "basic"
                  ? "Our Services"
                  : plan.id === "standard"
                  ? "What We Offer"
                  : plan.id === "professional"
                  ? "Our Expertise"
                  : "Exclusive Collection"}
              </strong>
            </div>

            <div className="mini-service-grid">
              {[1, 2, 3].map((item) => (
                <div
                  className="mini-service"
                  key={item}
                  style={{
                    background: cardDesign.background,
                    borderColor: cardDesign.accent,
                    borderRadius: cardDesign.radius
                  }}
                >
                  <span
                    className="mini-service-icon"
                    style={{
                      background: cardDesign.secondary,
                      color: cardDesign.primary
                    }}
                  >
                    {item}
                  </span>
                  <span>Service {item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="preview-overlay-label">
          Website Preview
        </div>
      </div>

      {/* Plan Details */}
      <div className="template-card-information">
        <div className="template-card-topline">
          <span className="template-plan-label">
            {cardDesign.name}
          </span>

          {isSelected && (
            <span className="template-selected-label">
              ✓ Selected
            </span>
          )}
        </div>

        <h3 style={{ color: cardDesign.text }}>
          {plan.name}
        </h3>

        <p className="template-card-description">
          {plan.description}
        </p>

        <div className="template-card-price">
          <span style={{ color: cardDesign.primary }}>
            ₹{price}
          </span>
          <small>One-time package</small>
        </div>

        <div className="template-card-features">
          <strong>What's included</strong>

          <ul>
            {(plan.features || []).slice(0, 5).map((feature, index) => (
              <li key={index}>
                <span style={{ color: cardDesign.primary }}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="template-card-actions">
          <button
            type="button"
            className="template-preview-button"
            onClick={() => onPreview(plan)}
          >
            Preview Website
          </button>

          <button
            type="button"
            className="template-select-button"
            style={{
              background: cardDesign.primary,
              borderColor: cardDesign.primary,
              color: cardDesign.buttonText,
              borderRadius: cardDesign.buttonRadius
            }}
            onClick={() => onSelect(plan)}
          >
            {isSelected ? "Selected ✓" : "Choose This Plan"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default TemplateCard;
