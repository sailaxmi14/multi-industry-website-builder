

// // function BasicTemplate({ business, theme }) {
// //   const company = business?.companyInfo || {};
// //   const branding = business?.brandingFounder || {};
// //   const services = business?.servicesPortfolio?.services || [];
// //   const contact = business?.contactDetails || {};

// //   const companyName = company.companyName || "Your Business";
// //   const tagline = company.tagline || theme?.heroDescription || "Professional solutions for your needs.";
// //   const primary = theme?.primaryColor || "#087F8C";
// //   const secondary = theme?.secondaryColor || "#E0F7F7";
// //   const accent = theme?.accentColor || "#20B2AA";

// //   const getImageUrl = (image) => {
// //     if (!image) return "";
// //     if (typeof image === "string") return image;
// //     return image.url || image.preview || "";
// //   };

// //   const logoUrl = getImageUrl(branding.logo);

// //   const serviceName = (service) =>
// //     typeof service === "string"
// //       ? service
// //       : service?.name || service?.title || "Our Service";

// //   const serviceDescription = (service) =>
// //     typeof service === "string"
// //       ? "Reliable and professional solutions designed around your needs."
// //       : service?.description || "Reliable and professional solutions designed around your needs.";

// //   const displayServices = services.length
// //     ? services.slice(0, 6)
// //     : [
// //         { title: "Quality Services", description: "We deliver reliable solutions with a focus on quality." },
// //         { title: "Expert Support", description: "Our team is ready to help you with your requirements." },
// //         { title: "Customer Care", description: "Your satisfaction is at the centre of everything we do." }
// //       ];

// //   const sectionStyle = {
// //     maxWidth: "1150px",
// //     margin: "auto",
// //     padding: "75px 24px"
// //   };

// //   return (
// //     <div
// //       style={{
// //         background: theme?.backgroundColor || "#ffffff",
// //         color: theme?.textColor || "#263238",
// //         fontFamily: theme?.fontFamily || "Arial, sans-serif",
// //         minHeight: "100vh",
// //         overflow: "hidden"
// //       }}
// //     >
// //       {/* Navigation */}
// //       <nav
// //         className="navbar navbar-expand-lg"
// //         style={{
// //           background: "#ffffff",
// //           padding: "16px 5%",
// //           borderBottom: "1px solid #edf0f2"
// //         }}
// //       >
// //         <div className="container-fluid">
// //           <a
// //             href="#basic-home"
// //             className="navbar-brand d-flex align-items-center gap-2 fw-bold"
// //             style={{ color: primary, fontSize: "21px" }}
// //           >
// //             {logoUrl && (
// //               <img
// //                 src={logoUrl}
// //                 alt="Company logo"
// //                 style={{
// //                   width: "42px",
// //                   height: "42px",
// //                   objectFit: "contain"
// //                 }}
// //               />
// //             )}
// //             {companyName}
// //           </a>

// //           <button
// //             className="navbar-toggler"
// //             type="button"
// //             data-bs-toggle="collapse"
// //             data-bs-target="#basicWebsiteNavbar"
// //             aria-controls="basicWebsiteNavbar"
// //             aria-expanded="false"
// //             aria-label="Toggle navigation"
// //           >
// //             <span className="navbar-toggler-icon" />
// //           </button>

// //           <div
// //             className="collapse navbar-collapse"
// //             id="basicWebsiteNavbar"
// //           >
// //             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
// //               {["Home", "About", "Services", "Contact"].map((item) => (
// //                 <a
// //                   key={item}
// //                   href={`#basic-${item.toLowerCase()}`}
// //                   className="nav-link fw-semibold"
// //                   style={{ color: "#475569", fontSize: "14px" }}
// //                 >
// //                   {item}
// //                 </a>
// //               ))}

// //               <a
// //                 href="#basic-contact"
// //                 className="btn text-white px-4 py-2 rounded-pill ms-lg-2"
// //                 style={{ background: primary }}
// //               >
// //                 Get in Touch
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Hero */}
// //       <section
// //         id="basic-home"
// //         style={{
// //           background: `linear-gradient(120deg, ${primary}, ${accent})`,
// //           color: "#ffffff",
// //           position: "relative",
// //           overflow: "hidden"
// //         }}
// //       >
// //         <div
// //           className="container"
// //           style={{
// //             maxWidth: "1150px",
// //             minHeight: "470px",
// //             padding: "85px 24px",
// //             display: "flex",
// //             alignItems: "center"
// //           }}
// //         >
// //           <div className="row align-items-center w-100 g-5">
// //             <div className="col-lg-7">
// //               <div
// //                 className="d-inline-block rounded-pill px-3 py-2 mb-4"
// //                 style={{
// //                   background: "rgba(255,255,255,0.16)",
// //                   fontSize: "12px",
// //                   letterSpacing: "1.5px",
// //                   fontWeight: "700"
// //                 }}
// //               >
// //                 WELCOME TO {companyName.toUpperCase()}
// //               </div>

// //               <h1
// //                 className="fw-bold mb-4"
// //                 style={{
// //                   fontSize: "clamp(36px, 5vw, 58px)",
// //                   lineHeight: "1.15",
// //                   maxWidth: "700px"
// //                 }}
// //               >
// //                 {companyName}
// //               </h1>

// //               <p
// //                 className="mb-4"
// //                 style={{
// //                   fontSize: "19px",
// //                   lineHeight: "1.8",
// //                   color: "rgba(255,255,255,0.9)",
// //                   maxWidth: "570px"
// //                 }}
// //               >
// //                 {tagline}
// //               </p>

// //               <p
// //                 style={{
// //                   color: "rgba(255,255,255,0.8)",
// //                   maxWidth: "560px",
// //                   lineHeight: "1.8"
// //                 }}
// //               >
// //                 {company.aboutCompany ||
// //                   "We are committed to providing dependable services and creating meaningful experiences for every customer."}
// //               </p>

// //               <div className="d-flex flex-wrap gap-3 mt-4">
// //                 <a
// //                   href="#basic-services"
// //                   className="btn btn-light rounded-pill px-4 py-3 fw-bold"
// //                   style={{ color: primary }}
// //                 >
// //                   Explore Services <span aria-hidden="true">→</span>
// //                 </a>

// //                 <a
// //                   href="#basic-contact"
// //                   className="btn rounded-pill px-4 py-3 fw-semibold"
// //                   style={{
// //                     border: "1px solid rgba(255,255,255,0.7)",
// //                     color: "#ffffff"
// //                   }}
// //                 >
// //                   Contact Us
// //                 </a>
// //               </div>
// //             </div>

// //             <div className="col-lg-5">
// //               <div
// //                 className="mx-auto"
// //                 style={{
// //                   maxWidth: "390px",
// //                   minHeight: "300px",
// //                   borderRadius: "30px",
// //                   background: "rgba(255,255,255,0.13)",
// //                   border: "1px solid rgba(255,255,255,0.3)",
// //                   padding: "35px",
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   justifyContent: "center",
// //                   textAlign: "center",
// //                   boxShadow: "0 25px 60px rgba(0,0,0,0.12)"
// //                 }}
// //               >
// //                 <div
// //                   className="mx-auto mb-4 rounded-circle d-flex align-items-center justify-content-center"
// //                   style={{
// //                     width: "100px",
// //                     height: "100px",
// //                     background: "#ffffff",
// //                     color: primary,
// //                     fontSize: "43px"
// //                   }}
// //                 >
// //                   {theme?.icon || "✦"}
// //                 </div>

// //                 <h3 className="fw-bold mb-2">
// //                   Quality You Can Trust
// //                 </h3>

// //                 <p
// //                   className="mb-0"
// //                   style={{ color: "rgba(255,255,255,0.85)", lineHeight: "1.7" }}
// //                 >
// //                   Professional service, personal attention, and a commitment to your satisfaction.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* About */}
// //       <section id="basic-about" style={sectionStyle}>
// //         <div className="row align-items-center g-4">
// //           <div className="col-lg-5">
// //             <span
// //               className="fw-bold text-uppercase"
// //               style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //             >
// //               Who We Are
// //             </span>

// //             <h2
// //               className="fw-bold mt-3 mb-3"
// //               style={{ color: primary, fontSize: "36px" }}
// //             >
// //               About Our Business
// //             </h2>

// //             <div
// //               style={{
// //                 width: "65px",
// //                 height: "4px",
// //                 borderRadius: "5px",
// //                 background: accent
// //               }}
// //             />
// //           </div>

// //           <div className="col-lg-7">
// //             <p
// //               className="mb-0"
// //               style={{
// //                 fontSize: "16px",
// //                 lineHeight: "2",
// //                 color: "#64748b"
// //               }}
// //             >
// //               {company.aboutCompany ||
// //                 `${companyName} is dedicated to delivering quality services and building lasting relationships with customers. We believe in professionalism, reliability, and customer satisfaction.`}
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services */}
// //       <section
// //         id="basic-services"
// //         style={{ background: secondary || "#f5f8fa" }}
// //       >
// //         <div style={sectionStyle}>
// //           <div className="text-center mb-5">
// //             <span
// //               className="fw-bold text-uppercase"
// //               style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //             >
// //               What We Offer
// //             </span>

// //             <h2
// //               className="fw-bold mt-2"
// //               style={{ color: primary, fontSize: "36px" }}
// //             >
// //               Our Services
// //             </h2>

// //             <p className="text-secondary mt-3">
// //               Discover how we can help you.
// //             </p>
// //           </div>

// //           <div className="row g-4">
// //             {displayServices.map((service, index) => (
// //               <div
// //                 className="col-md-6 col-lg-4"
// //                 key={service?.id || index}
// //               >
// //                 <div
// //                   className="h-100 p-4"
// //                   style={{
// //                     background: "#ffffff",
// //                     borderRadius: "16px",
// //                     border: "1px solid #edf0f2",
// //                     boxShadow: "0 8px 25px rgba(0,0,0,0.04)"
// //                   }}
// //                 >
// //                   <div
// //                     className="d-flex align-items-center justify-content-center rounded-3 mb-4"
// //                     style={{
// //                       width: "54px",
// //                       height: "54px",
// //                       background: secondary,
// //                       color: primary,
// //                       fontSize: "24px",
// //                       fontWeight: "bold"
// //                     }}
// //                   >
// //                     {String(index + 1).padStart(2, "0")}
// //                   </div>

// //                   <h5 className="fw-bold mb-3">
// //                     {serviceName(service)}
// //                   </h5>

// //                   <p
// //                     className="mb-0"
// //                     style={{ color: "#64748b", lineHeight: "1.8" }}
// //                   >
// //                     {serviceDescription(service)}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Contact */}
// //       <section id="basic-contact" style={sectionStyle}>
// //         <div
// //           className="row g-4 align-items-center p-4 p-lg-5"
// //           style={{
// //             background: "#f8fafc",
// //             borderRadius: "24px",
// //             border: "1px solid #edf0f2"
// //           }}
// //         >
// //           <div className="col-lg-5">
// //             <span
// //               className="fw-bold text-uppercase"
// //               style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //             >
// //               Let's Connect
// //             </span>

// //             <h2
// //               className="fw-bold mt-3 mb-3"
// //               style={{ color: primary, fontSize: "36px" }}
// //             >
// //               Get in Touch
// //             </h2>

// //             <p className="text-secondary" style={{ lineHeight: "1.8" }}>
// //               Have a question or want to know more about our services? Contact us today.
// //             </p>
// //           </div>

// //           <div className="col-lg-7">
// //             {[
// //               { label: "Phone", value: contact.phone, icon: "☎" },
// //               { label: "Email", value: contact.email, icon: "✉" },
// //               { label: "Address", value: contact.address, icon: "⌖" }
// //             ].filter((item) => item.value).map((item) => (
// //               <div
// //                 className="d-flex align-items-start gap-3 mb-3 p-3"
// //                 key={item.label}
// //                 style={{
// //                   background: "#ffffff",
// //                   borderRadius: "12px"
// //                 }}
// //               >
// //                 <div
// //                   className="rounded-3 d-flex align-items-center justify-content-center"
// //                   style={{
// //                     background: secondary,
// //                     color: primary,
// //                     width: "43px",
// //                     height: "43px",
// //                     flexShrink: 0,
// //                     fontSize: "20px"
// //                   }}
// //                 >
// //                   {item.icon}
// //                 </div>

// //                 <div>
// //                   <div className="fw-bold">{item.label}</div>
// //                   <div className="text-secondary">{item.value}</div>
// //                 </div>
// //               </div>
// //             ))}

// //             {contact.website && (
// //               <a
// //                 href={contact.website.startsWith("http") ? contact.website : `https://${contact.website}`}
// //                 target="_blank"
// //                 rel="noreferrer"
// //                 className="btn rounded-pill px-4 mt-2 text-white"
// //                 style={{ background: primary }}
// //               >
// //                 Visit Our Website →
// //               </a>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer
// //         className="text-center py-4 px-3"
// //         style={{ background: "#142b35", color: "#ffffff" }}
// //       >
// //         <h5 className="fw-bold mb-2">{companyName}</h5>
// //         <p className="mb-3" style={{ color: "#cbd5e1" }}>
// //           {tagline}
// //         </p>
// //         <div
// //           style={{
// //             borderTop: "1px solid rgba(255,255,255,0.15)",
// //             paddingTop: "18px",
// //             color: "#94a3b8",
// //             fontSize: "13px"
// //           }}
// //         >
// //           © {new Date().getFullYear()} {companyName}. All rights reserved.
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// // export default BasicTemplate;

// function BasicTemplate({ business, theme, design }) {
//   const company = business?.companyInfo || {};
//   const branding = business?.brandingFounder || {};
//   const services = business?.servicesPortfolio?.services || [];
//   const contact = business?.contactDetails || {};

//   const companyName = company.companyName || "Your Business";
//   const tagline =
//     company.tagline ||
//     theme?.heroDescription ||
//     "Professional solutions for your needs.";

//   const colors = design || {
//     primary: "#557A61",
//     secondary: "#EAF1EB",
//     accent: "#A8C5A9",
//     background: "#FFFFFF",
//     surface: "#F7FAF7",
//     text: "#26382C",
//     muted: "#718075",
//     navbar: "#FFFFFF",
//     navbarText: "#26382C",
//     buttonText: "#FFFFFF",
//     font: "Arial, sans-serif",
//     radius: "8px",
//     buttonRadius: "6px"
//   };

//   const getImageUrl = (image) => {
//     if (!image) return "";
//     if (typeof image === "string") return image;
//     return image.url || image.preview || "";
//   };

//   const logoUrl = getImageUrl(branding.logo);

//   const displayServices = services.length
//     ? services.slice(0, 6)
//     : [
//         {
//           title: "Quality Services",
//           description: "Reliable solutions designed around your needs."
//         },
//         {
//           title: "Expert Support",
//           description: "Professional assistance whenever you need it."
//         },
//         {
//           title: "Customer Care",
//           description: "Your satisfaction is our priority."
//         }
//       ];

//   const sectionStyle = {
//     maxWidth: "1150px",
//     margin: "auto",
//     padding: "75px 24px"
//   };

//   const headingStyle = {
//     color: colors.primary,
//     fontWeight: 700,
//     marginBottom: "18px"
//   };

//   return (
//     <div
//       style={{
//         background: colors.background,
//         color: colors.text,
//         fontFamily: colors.font,
//         minHeight: "100vh"
//       }}
//     >
//       {/* Navbar */}
//       <nav
//         className="navbar navbar-expand-lg"
//         style={{
//           background: colors.navbar,
//           padding: "18px 5%",
//           borderBottom: `1px solid ${colors.secondary}`
//         }}
//       >
//         <div className="container-fluid">
//           <a
//             href="#basic-home"
//             className="navbar-brand d-flex align-items-center gap-2 fw-bold"
//             style={{
//               color: colors.navbarText,
//               fontSize: "21px"
//             }}
//           >
//             {logoUrl && (
//               <img
//                 src={logoUrl}
//                 alt="Company logo"
//                 style={{
//                   width: "42px",
//                   height: "42px",
//                   objectFit: "contain"
//                 }}
//               />
//             )}
//             {companyName}
//           </a>

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#basicWebsiteNavbar"
//             aria-controls="basicWebsiteNavbar"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon" />
//           </button>

//           <div
//             className="collapse navbar-collapse"
//             id="basicWebsiteNavbar"
//           >
//             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
//               {["Home", "About", "Services", "Contact"].map((item) => (
//                 <a
//                   key={item}
//                   href={`#basic-${item.toLowerCase()}`}
//                   className="nav-link"
//                   style={{
//                     color: colors.navbarText,
//                     fontSize: "14px",
//                     fontWeight: 600
//                   }}
//                 >
//                   {item}
//                 </a>
//               ))}

//               <a
//                 href="#basic-contact"
//                 className="btn px-4 py-2 ms-lg-2"
//                 style={{
//                   background: colors.primary,
//                   color: colors.buttonText,
//                   borderRadius: colors.buttonRadius
//                 }}
//               >
//                 Get in Touch
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero */}
//       <section
//         id="basic-home"
//         style={{
//           background: colors.secondary,
//           padding: "90px 24px"
//         }}
//       >
//         <div
//           className="container"
//           style={{ maxWidth: "1150px" }}
//         >
//           <div className="row align-items-center g-5">
//             <div className="col-lg-7">
//               <span
//                 className="text-uppercase fw-bold"
//                 style={{
//                   color: colors.primary,
//                   letterSpacing: "2px",
//                   fontSize: "12px"
//                 }}
//               >
//                 Welcome to {companyName}
//               </span>

//               <h1
//                 className="fw-bold mt-3 mb-4"
//                 style={{
//                   fontSize: "clamp(36px, 5vw, 58px)",
//                   lineHeight: 1.15,
//                   color: colors.text
//                 }}
//               >
//                 {companyName}
//               </h1>

//               <p
//                 style={{
//                   color: colors.muted,
//                   fontSize: "19px",
//                   lineHeight: 1.8,
//                   maxWidth: "570px"
//                 }}
//               >
//                 {tagline}
//               </p>

//               <p
//                 style={{
//                   color: colors.muted,
//                   lineHeight: 1.8,
//                   maxWidth: "560px"
//                 }}
//               >
//                 {company.aboutCompany ||
//                   "We are committed to providing dependable services and creating meaningful experiences for every customer."}
//               </p>

//               <div className="d-flex flex-wrap gap-3 mt-4">
//                 <a
//                   href="#basic-services"
//                   className="btn px-4 py-3"
//                   style={{
//                     background: colors.primary,
//                     color: colors.buttonText,
//                     borderRadius: colors.buttonRadius
//                   }}
//                 >
//                   Explore Services →
//                 </a>

//                 <a
//                   href="#basic-contact"
//                   className="btn px-4 py-3"
//                   style={{
//                     border: `1px solid ${colors.primary}`,
//                     color: colors.primary,
//                     borderRadius: colors.buttonRadius
//                   }}
//                 >
//                   Contact Us
//                 </a>
//               </div>
//             </div>

//             <div className="col-lg-5">
//               <div
//                 className="p-5 text-center"
//                 style={{
//                   background: colors.surface,
//                   border: `1px solid ${colors.accent}`,
//                   borderRadius: colors.radius
//                 }}
//               >
//                 <div
//                   className="mb-4"
//                   style={{
//                     fontSize: "65px",
//                     color: colors.primary
//                   }}
//                 >
//                   {theme?.icon || "✦"}
//                 </div>

//                 <h3 className="fw-bold">
//                   Quality You Can Trust
//                 </h3>

//                 <p
//                   className="mb-0"
//                   style={{
//                     color: colors.muted,
//                     lineHeight: 1.8
//                   }}
//                 >
//                   Professional service, personal attention, and a
//                   commitment to your satisfaction.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* About */}
//       <section id="basic-about" style={sectionStyle}>
//         <div className="row align-items-center g-4">
//           <div className="col-lg-5">
//             <span
//               className="text-uppercase fw-bold"
//               style={{
//                 color: colors.primary,
//                 letterSpacing: "2px",
//                 fontSize: "12px"
//               }}
//             >
//               Who We Are
//             </span>

//             <h2
//               className="mt-3"
//               style={headingStyle}
//             >
//               About Our Business
//             </h2>

//             <div
//               style={{
//                 width: "55px",
//                 height: "3px",
//                 background: colors.accent
//               }}
//             />
//           </div>

//           <div className="col-lg-7">
//             <p
//               className="mb-0"
//               style={{
//                 color: colors.muted,
//                 fontSize: "16px",
//                 lineHeight: 2
//               }}
//             >
//               {company.aboutCompany ||
//                 `${companyName} is dedicated to delivering quality services and building lasting relationships with customers.`}
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Services */}
//       <section
//         id="basic-services"
//         style={{ background: colors.surface }}
//       >
//         <div style={sectionStyle}>
//           <div className="mb-5">
//             <span
//               className="text-uppercase fw-bold"
//               style={{
//                 color: colors.primary,
//                 letterSpacing: "2px",
//                 fontSize: "12px"
//               }}
//             >
//               What We Offer
//             </span>

//             <h2
//               className="mt-2"
//               style={headingStyle}
//             >
//               Our Services
//             </h2>

//             <p style={{ color: colors.muted }}>
//               Discover how we can help you.
//             </p>
//           </div>

//           <div className="row g-4">
//             {displayServices.map((service, index) => (
//               <div
//                 className="col-md-6 col-lg-4"
//                 key={service?.id || index}
//               >
//                 <div
//                   className="h-100 p-4"
//                   style={{
//                     background: colors.background,
//                     border: `1px solid ${colors.secondary}`,
//                     borderRadius: colors.radius
//                   }}
//                 >
//                   <div
//                     className="mb-3 fw-bold"
//                     style={{
//                       color: colors.primary,
//                       fontSize: "25px"
//                     }}
//                   >
//                     {String(index + 1).padStart(2, "0")}
//                   </div>

//                   <h5 className="fw-bold mb-3">
//                     {typeof service === "string"
//                       ? service
//                       : service?.name || service?.title || "Our Service"}
//                   </h5>

//                   <p
//                     className="mb-0"
//                     style={{
//                       color: colors.muted,
//                       lineHeight: 1.8
//                     }}
//                   >
//                     {typeof service === "string"
//                       ? "Reliable and professional solutions designed around your needs."
//                       : service?.description ||
//                         "Reliable and professional solutions designed around your needs."}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="basic-contact" style={sectionStyle}>
//         <div
//           className="row g-4 align-items-center p-4 p-lg-5"
//           style={{
//             background: colors.secondary,
//             borderRadius: colors.radius
//           }}
//         >
//           <div className="col-lg-5">
//             <span
//               className="text-uppercase fw-bold"
//               style={{
//                 color: colors.primary,
//                 letterSpacing: "2px",
//                 fontSize: "12px"
//               }}
//             >
//               Let's Connect
//             </span>

//             <h2
//               className="mt-3"
//               style={headingStyle}
//             >
//               Get in Touch
//             </h2>

//             <p style={{ color: colors.muted, lineHeight: 1.8 }}>
//               Have a question or want to know more about our services?
//               Contact us today.
//             </p>
//           </div>

//           <div className="col-lg-7">
//             {[
//               { label: "Phone", value: contact.phone, icon: "☎" },
//               { label: "Email", value: contact.email, icon: "✉" },
//               { label: "Address", value: contact.address, icon: "⌖" }
//             ]
//               .filter((item) => item.value)
//               .map((item) => (
//                 <div
//                   className="d-flex align-items-center gap-3 mb-3 p-3"
//                   key={item.label}
//                   style={{
//                     background: colors.background,
//                     borderRadius: colors.radius
//                   }}
//                 >
//                   <div
//                     className="d-flex align-items-center justify-content-center"
//                     style={{
//                       background: colors.secondary,
//                       color: colors.primary,
//                       width: "43px",
//                       height: "43px",
//                       flexShrink: 0,
//                       fontSize: "20px"
//                     }}
//                   >
//                     {item.icon}
//                   </div>

//                   <div>
//                     <div className="fw-bold">{item.label}</div>
//                     <div style={{ color: colors.muted }}>
//                       {item.value}
//                     </div>
//                   </div>
//                 </div>
//               ))}

//             {contact.website && (
//               <a
//                 href={
//                   contact.website.startsWith("http")
//                     ? contact.website
//                     : `https://${contact.website}`
//                 }
//                 target="_blank"
//                 rel="noreferrer"
//                 className="btn px-4 mt-2"
//                 style={{
//                   background: colors.primary,
//                   color: colors.buttonText,
//                   borderRadius: colors.buttonRadius
//                 }}
//               >
//                 Visit Our Website →
//               </a>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer
//         className="py-4 px-3 text-center"
//         style={{
//           background: colors.secondary,
//           color: colors.text,
//           borderTop: `1px solid ${colors.accent}`
//         }}
//       >
//         <h5 className="fw-bold">{companyName}</h5>

//         <p style={{ color: colors.muted }}>
//           {tagline}
//         </p>

//         <div
//           style={{
//             borderTop: `1px solid ${colors.accent}`,
//             paddingTop: "18px",
//             color: colors.muted,
//             fontSize: "13px"
//           }}
//         >
//           © {new Date().getFullYear()} {companyName}. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default BasicTemplate;

function BasicTemplate({ business, theme, design }) {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const stats = business?.businessStats || {};
  const data = business?.servicesPortfolio || {};
  const contact = business?.contactDetails || {};
  const reviews = business?.reviewsTestimonials?.reviews || [];

  const services = data.services || [];
  const portfolio = data.portfolio || [];
  const gallery = data.gallery || [];

  const colors = {
    primary: "#557A61",
    light: "#EAF1EB",
    background: "#FFFFFF",
    surface: "#F7F9F7",
    text: "#26382C",
    muted: "#718075",
    border: "#E2E9E3"
  };

  const imageSrc = (image) =>
    typeof image === "string"
      ? image
      : image
        ? URL.createObjectURL(image)
        : "";

  const sectionTitle = {
    color: colors.text,
    fontWeight: 700,
    marginBottom: 12
  };

  const card = {
    background: colors.background,
    border: `1px solid ${colors.border}`,
    borderRadius: 10,
    padding: 22,
    height: "100%"
  };

  return (
    <div style={{
      background: colors.background,
      color: colors.text,
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh"
    }}>
      <nav className="navbar navbar-expand-lg px-4 py-3"
        style={{ background: "#FFFFFF", borderBottom: `1px solid ${colors.border}` }}>
        <a className="navbar-brand fw-bold" href="#home"
          style={{ color: colors.primary }}>
          {company.companyName || "Your Business"}
        </a>

        <div className="ms-auto d-flex flex-wrap gap-3">
          {["about", "services", "gallery", "contact"].map((id) => (
            <a key={id} href={`#${id}`}
              className="text-decoration-none text-capitalize"
              style={{ color: colors.text, fontSize: 14 }}>
              {id}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="py-5 px-4"
        style={{ background: colors.light }}>
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="badge mb-3"
                style={{ background: "#D6E5D8", color: colors.primary }}>
                {company.industry || theme?.name || "WELCOME"}
              </span>
              <h1 className="display-4 fw-bold mb-3">
                {company.companyName || theme?.heroTitle || "Welcome to Our Business"}
              </h1>
              <p className="lead mb-4" style={{ color: colors.muted }}>
                {company.tagline || theme?.heroDescription || "Simple solutions. Quality service. Trusted results."}
              </p>
              <a href="#services" className="btn px-4 py-2"
                style={{ background: colors.primary, color: "#fff" }}>
                Explore Services
              </a>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              {branding.logo ? (
                <img src={imageSrc(branding.logo)} alt="Business"
                  className="img-fluid rounded-3"
                  style={{ maxHeight: 260, objectFit: "contain" }} />
              ) : (
                <div className="rounded-3 d-flex align-items-center justify-content-center"
                  style={{ height: 240, background: "#DCE8DD", fontSize: 70 }}>
                  {theme?.icon || "🏢"}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <p className="text-uppercase small fw-bold"
              style={{ color: colors.primary }}>About us</p>
            <h2 style={sectionTitle}>Who We Are</h2>
          </div>
          <div className="col-lg-8">
            <p style={{ color: colors.muted, lineHeight: 1.9 }}>
              {company.aboutCompany || "We are committed to providing dependable services and creating meaningful results for our customers."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: colors.surface }}>
        <div className="container">
          <h2 className="text-center mb-4" style={sectionTitle}>Business Highlights</h2>
          <div className="row g-3">
            {[
              ["Projects", stats.totalProjects],
              ["Clients", stats.totalClients],
              ["Years of Experience", stats.yearsOfExperience]
            ].map(([label, value]) => (
              <div className="col-md-4" key={label}>
                <div style={card} className="text-center">
                  <h2 style={{ color: colors.primary }}>{value || "—"}</h2>
                  <p className="mb-0" style={{ color: colors.muted }}>{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="container py-5">
        <h2 className="text-center mb-4" style={sectionTitle}>Our Services</h2>
        <div className="row g-3">
          {services.length ? services.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div style={card}>
                <h5>{item.title || item.name || item}</h5>
                <p className="mb-0" style={{ color: colors.muted }}>
                  {item.description || "Quality service delivered with care and attention."}
                </p>
              </div>
            </div>
          )) : <p className="text-center text-muted">Services will appear here.</p>}
        </div>
      </section>

      <section id="gallery" className="py-5" style={{ background: colors.surface }}>
        <div className="container">
          <h2 className="text-center mb-4" style={sectionTitle}>Gallery</h2>
          <div className="row g-3">
            {gallery.length ? gallery.map((item, index) => (
              <div className="col-md-4" key={index}>
                <img src={imageSrc(item)} alt={`Gallery ${index + 1}`}
                  className="w-100 rounded-3"
                  style={{ height: 220, objectFit: "cover" }} />
              </div>
            )) : <p className="text-center text-muted">Gallery images will appear here.</p>}
          </div>
        </div>
      </section>

      {portfolio.length > 0 && (
        <section className="container py-5">
          <h2 className="text-center mb-4" style={sectionTitle}>Our Work</h2>
          <div className="row g-3">
            {portfolio.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div style={card}>
                  <h5>{item.title || item.projectName || `Project ${index + 1}`}</h5>
                  <p className="mb-0" style={{ color: colors.muted }}>
                    {item.description || "A project completed by our team."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {branding.founderName && (
        <section className="py-5" style={{ background: colors.light }}>
          <div className="container text-center">
            <h2 style={sectionTitle}>Meet Our Founder</h2>
            {branding.founderPhoto && (
              <img src={imageSrc(branding.founderPhoto)} alt="Founder"
                className="rounded-circle my-3"
                style={{ width: 120, height: 120, objectFit: "cover" }} />
            )}
            <h5>{branding.founderName}</h5>
            <p className="mx-auto" style={{ maxWidth: 650, color: colors.muted }}>
              {branding.founderBio}
            </p>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="container py-5">
          <h2 className="text-center mb-4" style={sectionTitle}>Customer Reviews</h2>
          <div className="row g-3">
            {reviews.map((review, index) => (
              <div className="col-md-4" key={index}>
                <div style={card}>
                  <p>“{review.comment || review.review || "Great experience!"}”</p>
                  <strong>{review.customerName || review.name || "Customer"}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="py-5"
        style={{ background: colors.light }}>
        <div className="container text-center">
          <h2 style={sectionTitle}>Contact Us</h2>
          <p>Phone: {contact.phone || "Not provided"}</p>
          <p>Email: {contact.email || "Not provided"}</p>
          <p>Address: {contact.address || "Not provided"}</p>
          {contact.website && <p>Website: {contact.website}</p>}
          {contact.googleMapLink && (
            <a href={contact.googleMapLink} target="_blank" rel="noreferrer"
              className="btn mt-2"
              style={{ background: colors.primary, color: "#fff" }}>
              View Location
            </a>
          )}
        </div>
      </section>

      <footer className="text-center py-4"
        style={{ background: colors.primary, color: "#fff" }}>
        <h5>{company.companyName || "Your Business"}</h5>
        <p className="mb-0">© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

export default BasicTemplate;