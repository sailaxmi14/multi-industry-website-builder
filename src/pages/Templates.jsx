
// // import { useState } from "react";

// // import pricingPlans from "../data/pricingPlans";
// // import industryThemes from "../data/industryThemes";

// // import TemplateCard from "../components/templates/TemplateCard";
// // import TemplatePreview from "../components/templates/TemplatePreview";

// // import "../assets/styles/templates/templates.css";

// // const getSavedBusiness = () => {
// //   try {
// //     const savedData = sessionStorage.getItem("businessData");
// //     return savedData ? JSON.parse(savedData) : null;
// //   } catch {
// //     return null;
// //   }
// // };

// // function Templates() {
// //   const [business, setBusiness] = useState(getSavedBusiness);

// //   const [industry, setIndustry] = useState(() => {
// //     const savedIndustry = getSavedBusiness()?.companyInfo?.industry;

// //     return industryThemes[savedIndustry]
// //       ? savedIndustry
// //       : "Healthcare";
// //   });

// //   const [selectedPlan, setSelectedPlan] = useState(null);
// //   const [previewPlan, setPreviewPlan] = useState(null);
// //   const [showCheckout, setShowCheckout] = useState(false);
// //   const [paymentComplete, setPaymentComplete] = useState(false);

// //   const theme = industryThemes[industry] || industryThemes.Other;

// //   const handleIndustryChange = (event) => {
// //     const selectedIndustry = event.target.value;

// //     setIndustry(selectedIndustry);
// //     setSelectedPlan(null);

// //     if (business) {
// //       const updatedBusiness = {
// //         ...business,
// //         companyInfo: {
// //           ...business.companyInfo,
// //           industry: selectedIndustry
// //         }
// //       };

// //       setBusiness(updatedBusiness);

// //       sessionStorage.setItem(
// //         "businessData",
// //         JSON.stringify(updatedBusiness)
// //       );
// //     }
// //   };

// //   const handleSelectPlan = (plan) => {
// //     setSelectedPlan(plan);
// //     setPaymentComplete(false);
// //   };

// //   const handleCheckout = () => {
// //     if (selectedPlan) {
// //       setShowCheckout(true);
// //     }
// //   };

// //   const handleMockPayment = () => {
// //     const checkoutDetails = {
// //       planId: selectedPlan.id,
// //       planName: selectedPlan.name,
// //       amount: selectedPlan.price,
// //       businessName:
// //         business?.companyInfo?.companyName || "Your Business",
// //       status: "demo-success",
// //       date: new Date().toISOString()
// //     };

// //     sessionStorage.setItem(
// //       "demoCheckout",
// //       JSON.stringify(checkoutDetails)
// //     );

// //     setPaymentComplete(true);
// //   };

// //   const closeCheckout = () => {
// //     setShowCheckout(false);
// //     setPaymentComplete(false);
// //   };

// //   return (
// //     <div className="container-fluid template-page py-5 px-4 px-lg-5">

// //       {/* Page Heading */}
// //       <div className="text-center mb-5">
// //         <h1 className="fw-bold">
// //           Choose Your Website Template
// //         </h1>

// //         <p className="text-muted">
// //           Select your industry and choose a website package.
// //         </p>
// //       </div>

// //       {/* Business Information */}
// //       {business ? (
// //         <div className="alert alert-info text-center">
// //           <strong>Business:</strong>{" "}
// //           {business.companyInfo?.companyName || "Your Business"}
// //         </div>
// //       ) : (
// //         <div className="alert alert-warning text-center">
// //           No business information found. Please complete the business form first.
// //         </div>
// //       )}

// //       {/* Industry Selection */}
// //       <div className="row justify-content-center mb-5">
// //         <div className="col-md-6 col-lg-5">
// //           <label
// //             htmlFor="industry"
// //             className="form-label fw-bold"
// //           >
// //             Select Your Industry
// //           </label>

// //           <select
// //             id="industry"
// //             className="form-select form-select-lg"
// //             value={industry}
// //             onChange={handleIndustryChange}
// //           >
// //             {Object.keys(industryThemes).map((industryName) => (
// //               <option key={industryName} value={industryName}>
// //                 {industryThemes[industryName].icon} {industryName}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //       </div>

// //       {/* Industry Theme */}
// //       <div
// //         className="text-center rounded-4 p-4 mb-5"
// //         style={{
// //           background: theme.heroGradient,
// //           color: "#ffffff"
// //         }}
// //       >
// //         <h2>
// //           {theme.icon} {theme.name}
// //         </h2>

// //         <h4>{theme.heroTitle}</h4>

// //         <p className="mb-0">
// //           {theme.heroDescription}
// //         </p>
// //       </div>

// //       {/* Four Pricing Plans */}
// //       <div className="row g-4 template-gallery">
// //         {pricingPlans.map((plan) => (
// //           <div
// //             className="col-12 col-sm-6 col-xl-3"
// //             key={plan.id}
// //           >
// //             <TemplateCard
// //               plan={plan}
// //               theme={theme}
// //               isSelected={selectedPlan?.id === plan.id}
// //               onPreview={() => setPreviewPlan(plan)}
// //               onSelect={() => handleSelectPlan(plan)}
// //             />
// //           </div>
// //         ))}
// //       </div>

// //       {/* Selected Plan */}
// //       {selectedPlan && (
// //         <div className="card shadow-sm mt-5">
// //           <div className="card-body text-center p-4">
// //             <h4>{selectedPlan.name} Plan Selected</h4>

// //             <h3 className="my-3">
// //               ₹{Number(selectedPlan.price).toLocaleString("en-IN")}
// //             </h3>

// //             <button
// //               className="btn btn-primary me-2"
// //               onClick={handleCheckout}
// //             >
// //               Continue to Checkout
// //             </button>

// //             <button
// //               className="btn btn-outline-secondary"
// //               onClick={() => setSelectedPlan(null)}
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       {/* Template Preview */}
// //       {previewPlan && (
// //         <TemplatePreview
// //           plan={previewPlan}
// //           theme={theme}
// //           business={business}
// //           onClose={() => setPreviewPlan(null)}
// //         />
// //       )}

// //       {/* Demo Checkout */}
// //       {showCheckout && selectedPlan && (
// //         <div
// //           className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
// //           style={{
// //             backgroundColor: "rgba(0,0,0,0.65)",
// //             zIndex: 2000,
// //             padding: "15px"
// //           }}
// //         >
// //           <div
// //             className="card shadow-lg"
// //             style={{
// //               width: "100%",
// //               maxWidth: "480px",
// //               borderRadius: "15px"
// //             }}
// //           >
// //             <div className="card-body p-4">

// //               {paymentComplete ? (
// //                 <div className="text-center">
// //                   <div className="display-3 text-success">
// //                     ✓
// //                   </div>

// //                   <h3 className="text-success">
// //                     Demo Checkout Successful!
// //                   </h3>

// //                   <p className="text-muted">
// //                     Your demo checkout has been recorded locally.
// //                     No real payment was made.
// //                   </p>

// //                   <button
// //                     className="btn btn-success mt-3"
// //                     onClick={closeCheckout}
// //                   >
// //                     Finish
// //                   </button>
// //                 </div>
// //               ) : (
// //                 <>
// //                   <div className="d-flex justify-content-between align-items-center">
// //                     <h4>Checkout</h4>

// //                     <button
// //                       className="btn-close"
// //                       onClick={closeCheckout}
// //                       aria-label="Close checkout"
// //                     />
// //                   </div>

// //                   <hr />

// //                   <p>
// //                     <strong>Business:</strong>{" "}
// //                     {business?.companyInfo?.companyName || "Your Business"}
// //                   </p>

// //                   <p>
// //                     <strong>Selected Plan:</strong>{" "}
// //                     {selectedPlan.name}
// //                   </p>

// //                   <h3 className="text-primary my-3">
// //                     ₹{Number(selectedPlan.price).toLocaleString("en-IN")}
// //                   </h3>

// //                   <div className="alert alert-warning">
// //                     This is a demonstration checkout. No actual payment
// //                     will be collected.
// //                   </div>

// //                   <button
// //                     className="btn btn-primary w-100"
// //                     onClick={handleMockPayment}
// //                   >
// //                     Confirm Demo Checkout
// //                   </button>

// //                   <button
// //                     className="btn btn-outline-secondary w-100 mt-2"
// //                     onClick={closeCheckout}
// //                   >
// //                     Cancel
// //                   </button>
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default Templates;

// import { useState } from "react";
// import pricingPlans from "../data/pricingPlans";
// import industryThemes from "../data/industryThemes";

// import TemplateCard from "../components/templates/TemplateCard";
// import TemplatePreview from "../components/templates/TemplatePreview";

// import "../assets/styles/templates/templates.css";

// const getSavedBusiness = () => {
//   try {
//     const saved = sessionStorage.getItem("businessData");
//     return saved ? JSON.parse(saved) : null;
//   } catch {
//     return null;
//   }
// };

// function Templates() {
//   const [business, setBusiness] = useState(getSavedBusiness);

//   const [industry, setIndustry] = useState(() => {
//     const savedIndustry = getSavedBusiness()?.companyInfo?.industry;
//     return industryThemes[savedIndustry] ? savedIndustry : "Healthcare";
//   });

//   const [selectedPlan, setSelectedPlan] = useState(null);
//   const [previewPlan, setPreviewPlan] = useState(null);
//   const [showCheckout, setShowCheckout] = useState(false);
//   const [paymentComplete, setPaymentComplete] = useState(false);

//   const theme = industryThemes[industry] || industryThemes.Other || Object.values(industryThemes)[0];

//   const handleIndustryChange = (industryName) => {
//     setIndustry(industryName);
//     setSelectedPlan(null);

//     if (business) {
//       const updatedBusiness = {
//         ...business,
//         companyInfo: {
//           ...business.companyInfo,
//           industry: industryName
//         }
//       };

//       setBusiness(updatedBusiness);
//       sessionStorage.setItem("businessData", JSON.stringify(updatedBusiness));
//     }
//   };

//   const handleSelectPlan = (plan) => {
//     setSelectedPlan(plan);
//     setPaymentComplete(false);
//   };

//   const handleCheckout = () => {
//     if (selectedPlan) setShowCheckout(true);
//   };

//   const handleMockPayment = () => {
//     const checkoutDetails = {
//       planId: selectedPlan.id,
//       planName: selectedPlan.name,
//       amount: selectedPlan.price,
//       businessName: business?.companyInfo?.companyName || "Your Business",
//       status: "demo-success",
//       date: new Date().toISOString()
//     };

//     sessionStorage.setItem("demoCheckout", JSON.stringify(checkoutDetails));
//     setPaymentComplete(true);
//   };

//   const closeCheckout = () => {
//     setShowCheckout(false);
//     setPaymentComplete(false);
//   };

//   return (
//     <main className="templates-page">
//       <section className="templates-heading">
//         <div className="templates-eyebrow">
//           <span className="eyebrow-dot" />
//           WEBSITE BUILDER / TEMPLATES
//         </div>

//         <div className="templates-heading-row">
//           <div>
//             <h1>Choose a design that<br />makes your business stand out.</h1>
//             <p>
//               Explore our website packages. Preview each design and choose
//               the right fit for your business.
//             </p>
//           </div>

//           <div className="template-step-indicator">
//             <span className="step-number">02</span>
//             <span>
//               <strong>Choose your design</strong>
//               <small>Step 2 of 3</small>
//             </span>
//           </div>
//         </div>
//       </section>

//       {business && (
//         <div className="template-business-strip">
//           <div className="business-strip-icon">
//             <i className="bi bi-building" />
//           </div>
//           <div>
//             <small>CREATING WEBSITE FOR</small>
//             <strong>{business.companyInfo?.companyName || "Your Business"}</strong>
//           </div>
//           <span className="business-ready">
//             <i className="bi bi-check-circle-fill" /> Details added
//           </span>
//         </div>
//       )}

//       {!business && (
//         <div className="template-notice">
//           <i className="bi bi-info-circle" />
//           Complete your business form first to personalize your website preview.
//         </div>
//       )}

//       <section className="industry-section">
//         <div className="section-heading">
//           <div>
//             <span className="section-kicker">PERSONALIZE YOUR DESIGN</span>
//             <h2>What's your industry?</h2>
//           </div>
//           <span className="industry-hint">Choose an industry to update the previews</span>
//         </div>

//         <div className="industry-options">
//           {Object.keys(industryThemes).map((industryName) => {
//             const item = industryThemes[industryName];
//             const active = industry === industryName;

//             return (
//               <button
//                 type="button"
//                 key={industryName}
//                 className={`industry-option ${active ? "active" : ""}`}
//                 onClick={() => handleIndustryChange(industryName)}
//                 style={active ? { "--industry-color": item.primaryColor } : {}}
//               >
//                 <span className="industry-option-icon">{item.icon}</span>
//                 <span>{industryName}</span>
//                 {active && <i className="bi bi-check-circle-fill" />}
//               </button>
//             );
//           })}
//         </div>
//       </section>

//       <section className="plans-section">
//         <div className="section-heading plans-heading">
//           <div>
//             <span className="section-kicker">OUR WEBSITE PACKAGES</span>
//             <h2>Find the right plan for you</h2>
//             <p>Every plan gives you a professional, industry-focused website.</p>
//           </div>
//           <div className="plans-count">
//             <i className="bi bi-grid-3x3-gap-fill" />
//             4 packages
//           </div>
//         </div>

//         <div className="plans-grid">
//           {pricingPlans.map((plan) => (
//             <TemplateCard
//               key={plan.id}
//               plan={plan}
//               theme={theme}
//               isSelected={selectedPlan?.id === plan.id}
//               onPreview={() => setPreviewPlan(plan)}
//               onSelect={() => handleSelectPlan(plan)}
//             />
//           ))}
//         </div>
//       </section>

//       {selectedPlan && (
//         <section className="selected-plan-bar">
//           <div className="selected-plan-info">
//             <span className="selected-check">
//               <i className="bi bi-check-lg" />
//             </span>
//             <div>
//               <small>YOUR SELECTED PACKAGE</small>
//               <strong>{selectedPlan.name} Website</strong>
//             </div>
//           </div>

//           <div className="selected-plan-price">
//             ₹{Number(selectedPlan.price).toLocaleString("en-IN")}
//           </div>

//           <button className="checkout-button" onClick={handleCheckout}>
//             Continue to checkout <i className="bi bi-arrow-right" />
//           </button>

//           <button
//             className="clear-selection"
//             onClick={() => setSelectedPlan(null)}
//             aria-label="Clear selected plan"
//           >
//             <i className="bi bi-x-lg" />
//           </button>
//         </section>
//       )}

//       {previewPlan && (
//         <TemplatePreview
//           plan={previewPlan}
//           theme={theme}
//           business={business}
//           onClose={() => setPreviewPlan(null)}
//         />
//       )}

//       {showCheckout && selectedPlan && (
//         <div className="checkout-overlay">
//           <div className="checkout-dialog">
//             {paymentComplete ? (
//               <div className="checkout-success">
//                 <div className="success-icon">
//                   <i className="bi bi-check-lg" />
//                 </div>
//                 <span className="section-kicker">DEMO CHECKOUT</span>
//                 <h2>Checkout successful!</h2>
//                 <p>
//                   Your demo checkout has been recorded locally.
//                   No real payment was made.
//                 </p>
//                 <button className="checkout-button" onClick={closeCheckout}>
//                   Finish <i className="bi bi-arrow-right" />
//                 </button>
//               </div>
//             ) : (
//               <>
//                 <div className="checkout-dialog-heading">
//                   <div>
//                     <span className="section-kicker">SECURE CHECKOUT DEMO</span>
//                     <h2>Review your package</h2>
//                   </div>
//                   <button onClick={closeCheckout} aria-label="Close checkout">
//                     <i className="bi bi-x-lg" />
//                   </button>
//                 </div>

//                 <div className="checkout-summary">
//                   <div>
//                     <small>BUSINESS</small>
//                     <strong>{business?.companyInfo?.companyName || "Your Business"}</strong>
//                   </div>
//                   <div>
//                     <small>PACKAGE</small>
//                     <strong>{selectedPlan.name}</strong>
//                   </div>
//                   <div className="checkout-total">
//                     <small>TOTAL</small>
//                     <strong>₹{Number(selectedPlan.price).toLocaleString("en-IN")}</strong>
//                   </div>
//                 </div>

//                 <div className="checkout-demo-note">
//                   <i className="bi bi-info-circle" />
//                   This is a demonstration checkout. No actual payment will be collected.
//                 </div>

//                 <button className="checkout-button checkout-full" onClick={handleMockPayment}>
//                   Confirm demo checkout <i className="bi bi-arrow-right" />
//                 </button>
//                 <button className="checkout-cancel" onClick={closeCheckout}>
//                   Cancel
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

// export default Templates;

import { useState } from "react";
import pricingPlans from "../data/pricingPlans";
import industryThemes from "../data/industryThemes";

import TemplateCard from "../components/templates/TemplateCard";
import TemplatePreview from "../components/templates/TemplatePreview";
import templateDesigns from "../data/templateDesigns";
import "../assets/styles/templates/templates.css";

const getSavedBusiness = () => {
  try {
    const saved = sessionStorage.getItem("businessData");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

function Templates() {
  const [business, setBusiness] = useState(getSavedBusiness);

  const [industry, setIndustry] = useState(() => {
    const savedIndustry = getSavedBusiness()?.companyInfo?.industry;
    return industryThemes[savedIndustry] ? savedIndustry : "Healthcare";
  });

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [previewPlan, setPreviewPlan] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const theme = industryThemes[industry] || industryThemes.Other || Object.values(industryThemes)[0];

  const handleIndustryChange = (selectedIndustry) => {
    if (!industryThemes[selectedIndustry]) return;

    setIndustry(selectedIndustry);
    setSelectedPlan(null);

    if (business) {
      const updatedBusiness = {
        ...business,
        companyInfo: {
          ...(business.companyInfo || {}),
          industry: selectedIndustry
        }
      };

      setBusiness(updatedBusiness);
      try {
        sessionStorage.setItem("businessData", JSON.stringify(updatedBusiness));
      } catch (error) {
        console.warn("Could not save business information in this browser.", error);
      }
    }
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setPaymentComplete(false);
  };

  const handleMockPayment = () => {
    if (!selectedPlan) return;

    sessionStorage.setItem(
      "demoCheckout",
      JSON.stringify({
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amount: selectedPlan.price,
        businessName:
          business?.companyInfo?.companyName || "Your Business",
        status: "demo-success",
        date: new Date().toISOString()
      })
    );

    setPaymentComplete(true);
  };

  const closeCheckout = () => {
    setShowCheckout(false);
    setPaymentComplete(false);
  };

  return (
    <main className="templates-page">
      <section className="templates-heading">
        <span className="templates-eyebrow">
          <i className="eyebrow-dot" />
          WEBSITE BUILDER / DESIGN COLLECTION
        </span>

        <div className="templates-heading-row">
          <div>
            <h1>Find your website style.</h1>
            <p>
              Choose an industry and explore four website packages.
              Preview each design before selecting your plan.
            </p>
          </div>

          <div className="template-step-indicator">
            <span className="step-number">02</span>
            <span>
              <strong>Choose your design</strong>
              <small>One more step towards your website</small>
            </span>
          </div>
        </div>
      </section>

      {business ? (
        <div className="template-business-strip">
          <div className="business-strip-icon">✦</div>
          <div>
            <small>YOUR BUSINESS</small>
            <strong>
              {business.companyInfo?.companyName || "Your Business"}
            </strong>
          </div>
          <span className="business-ready">
            <i>●</i> Information loaded
          </span>
        </div>
      ) : (
        <div className="template-notice">
          Please complete your business information to personalize your
          website.
        </div>
      )}

      <section className="industry-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 / INDUSTRY</span>
            <h2>What does your business do?</h2>
          </div>
          <span className="industry-hint">
            Select an industry to customize your designs
          </span>
        </div>

        <div className="industry-options">
          {Object.keys(industryThemes).map((name) => {
            const selected = industry === name;

            return (
              <button
                type="button"
                key={name}
                className={`industry-option ${selected ? "active" : ""}`}
                style={{
                  "--industry-color":
                    industryThemes[name].primaryColor || "#6259d9"
                }}
                onClick={() => handleIndustryChange(name)}
              >
                <span className="industry-option-icon">
                  {industryThemes[name].icon}
                </span>
                <span>{name}</span>
                {selected && <i>✓</i>}
              </button>
            );
          })}
        </div>
      </section>

      <section className="plans-section">
        <div className="section-heading plans-heading">
          <div>
            <span className="section-kicker">02 / WEBSITE PACKAGES</span>
            <h2>Choose the right package</h2>
            <p>
              Four design levels, each with a different set of features.
            </p>
          </div>

          <span className="plans-count">
            ✦ {pricingPlans.length} DESIGNS AVAILABLE
          </span>
        </div>

        <div className="plans-grid">
          {pricingPlans.map((plan) => (
            <TemplateCard
              key={plan.id}
              plan={plan}
              theme={theme}
              design={templateDesigns[plan.id]}
              isSelected={selectedPlan?.id === plan.id}
              onPreview={() => setPreviewPlan(plan)}
              onSelect={() => handleSelectPlan(plan)}
            />
          ))}
        </div>
      </section>

      {selectedPlan && (
        <div className="selected-plan-bar">
          <div className="selected-plan-info">
            <span className="selected-check">✓</span>
            <span>
              <small>YOUR SELECTED PACKAGE</small>
              <strong>{selectedPlan.name}</strong>
            </span>
          </div>

          <div className="selected-plan-price">
            ₹{Number(selectedPlan.price).toLocaleString("en-IN")}
          </div>

          <button
            type="button"
            className="checkout-button"
            onClick={() => setShowCheckout(true)}
          >
            Continue to Checkout →
          </button>

          <button
            type="button"
            className="clear-selection"
            onClick={() => setSelectedPlan(null)}
            aria-label="Clear selection"
          >
            ×
          </button>
        </div>
      )}

      {previewPlan && (
        <TemplatePreview
          plan={previewPlan}
          theme={theme}
          business={business}
          onClose={() => setPreviewPlan(null)}
        />
      )}

      {showCheckout && selectedPlan && (
        <div className="checkout-overlay">
          <div className="checkout-dialog">
            {paymentComplete ? (
              <div className="checkout-success">
                <div className="success-icon">✓</div>
                <span className="section-kicker">DEMO CHECKOUT</span>
                <h2>Checkout recorded!</h2>
                <p>
                  Your demonstration checkout was saved locally.
                  No real payment was processed.
                </p>
                <button
                  type="button"
                  className="checkout-button checkout-full"
                  onClick={closeCheckout}
                >
                  Finish
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-dialog-heading">
                  <div>
                    <span className="section-kicker">FINAL STEP</span>
                    <h2>Review your package</h2>
                  </div>
                  <button
                    type="button"
                    onClick={closeCheckout}
                    aria-label="Close checkout"
                  >
                    ×
                  </button>
                </div>

                <div className="checkout-summary">
                  <div>
                    <small>BUSINESS</small>
                    <strong>
                      {business?.companyInfo?.companyName || "Your Business"}
                    </strong>
                  </div>
                  <div>
                    <small>PACKAGE</small>
                    <strong>{selectedPlan.name}</strong>
                  </div>
                  <div className="checkout-total">
                    <small>TOTAL</small>
                    <strong>
                      ₹{Number(selectedPlan.price).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>

                <div className="checkout-demo-note">
                  This is a demo checkout. No actual payment will be
                  collected.
                </div>

                <button
                  type="button"
                  className="checkout-button checkout-full"
                  onClick={handleMockPayment}
                >
                  Confirm Demo Checkout
                </button>

                <button
                  type="button"
                  className="checkout-cancel"
                  onClick={closeCheckout}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default Templates;
