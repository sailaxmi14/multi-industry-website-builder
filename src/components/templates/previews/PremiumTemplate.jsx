
// // import React from "react";

// // function PremiumTemplate({ business, theme }) {
// //   const company = business?.companyInfo || {};
// //   const branding = business?.brandingFounder || {};
// //   const servicesData = business?.servicesPortfolio || {};
// //   const stats = business?.businessStats || {};
// //   const reviewsData = business?.reviewsTestimonials || {};
// //   const contact = business?.contactDetails || {};

// //   const services = servicesData.services || [];
// //   const portfolio = servicesData.portfolio || [];
// //   const gallery = servicesData.gallery || [];
// //   const reviews = reviewsData.reviews || [];

// //   const companyName = company.companyName || "Your Business";
// //   const primaryColor = theme?.primaryColor || "#4f46e5";
// //   const secondaryColor = theme?.secondaryColor || "#312e81";
// //   const accentColor = theme?.accentColor || "#f59e0b";
// //   const backgroundColor = theme?.backgroundColor || "#f8fafc";
// //   const textColor = theme?.textColor || "#1e293b";

// //   const getImageUrl = (image) => {
// //     if (!image) return "";
// //     if (typeof image === "string") return image;
// //     return image.url || image.preview || "";
// //   };

// //   const getMapUrl = (value) => {
// //     if (!value) return "";

// //     if (value.includes("/maps/embed")) {
// //       return value;
// //     }

// //     if (
// //       value.includes("maps.app.goo.gl") ||
// //       value.includes("goo.gl/maps")
// //     ) {
// //       return "";
// //     }

// //     try {
// //       const url = new URL(value);
// //       const query =
// //         url.searchParams.get("q") ||
// //         url.searchParams.get("query");

// //       if (query) {
// //         return `https://maps.google.com/maps?q=${encodeURIComponent(
// //           query
// //         )}&output=embed`;
// //       }
// //     } catch {
// //       // Treat the value as a location search query.
// //     }

// //     return `https://maps.google.com/maps?q=${encodeURIComponent(
// //       value
// //     )}&output=embed`;
// //   };

// //   const mapUrl = getMapUrl(contact.googleMapLink);

// //   return (
// //     <div
// //       className="website-template premium-template"
// //       style={{
// //         backgroundColor,
// //         color: textColor,
// //         fontFamily: theme?.fontFamily || "Arial, sans-serif"
// //       }}
// //     >
// //       {/* Navigation */}
// //       <nav
// //         className="navbar navbar-expand-lg navbar-dark"
// //         style={{ backgroundColor: secondaryColor }}
// //       >
// //         <div className="container">
// //           <a className="navbar-brand" href="#premium-home">
// //             {getImageUrl(branding.logo) && (
// //               <img
// //                 src={getImageUrl(branding.logo)}
// //                 alt="Business logo"
// //                 style={{
// //                   width: 45,
// //                   height: 45,
// //                   objectFit: "contain",
// //                   marginRight: 10
// //                 }}
// //               />
// //             )}
// //             {companyName}
// //           </a>

// //           <button
// //             className="navbar-toggler"
// //             type="button"
// //             data-bs-toggle="collapse"
// //             data-bs-target="#premiumNavbar"
// //             aria-controls="premiumNavbar"
// //             aria-expanded="false"
// //             aria-label="Toggle navigation"
// //           >
// //             <span className="navbar-toggler-icon" />
// //           </button>

// //           <div
// //             className="collapse navbar-collapse"
// //             id="premiumNavbar"
// //           >
// //             <ul className="navbar-nav ms-auto">
// //               {[
// //                 ["Home", "#premium-home"],
// //                 ["About", "#premium-about"],
// //                 ["Services", "#premium-services"],
// //                 ["Portfolio", "#premium-portfolio"],
// //                 ["Contact", "#premium-contact"]
// //               ].map(([label, link]) => (
// //                 <li className="nav-item" key={label}>
// //                   <a className="nav-link" href={link}>
// //                     {label}
// //                   </a>
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Premium Hero */}
// //       <section
// //         id="premium-home"
// //         className="hero-section"
// //         style={{
// //           background: theme?.heroGradient ||
// //             `linear-gradient(120deg, ${secondaryColor}, ${primaryColor})`,
// //           color: "#ffffff",
// //           minHeight: 500,
// //           justifyContent: "center"
// //         }}
// //       >
// //         <div className="container">
// //           <span
// //             className="badge rounded-pill mb-3 p-2"
// //             style={{
// //               backgroundColor: accentColor,
// //               color: "#ffffff"
// //             }}
// //           >
// //             PREMIUM EXPERIENCE
// //           </span>

// //           <h1>
// //             {theme?.heroTitle || company.tagline || companyName}
// //           </h1>

// //           <p className="mt-3">
// //             {company.tagline ||
// //               theme?.heroDescription ||
// //               "Welcome to our professional business website."}
// //           </p>

// //           <a
// //             href="#premium-contact"
// //             className="btn mt-3"
// //             style={{
// //               backgroundColor: accentColor,
// //               color: "#ffffff",
// //               border: "none"
// //             }}
// //           >
// //             Contact Us
// //           </a>
// //         </div>
// //       </section>

// //       {/* About */}
// //       <section id="premium-about">
// //         <div className="container">
// //           <div className="row align-items-center g-4">
// //             <div className="col-lg-7">
// //               <span
// //                 style={{
// //                   color: primaryColor,
// //                   fontWeight: "bold"
// //                 }}
// //               >
// //                 ABOUT OUR COMPANY
// //               </span>

// //               <h2 className="mt-2">Who We Are</h2>

// //               <p>
// //                 {company.aboutCompany ||
// //                   "We are dedicated to providing excellent services and creating valuable experiences for our customers."}
// //               </p>
// //             </div>

// //             <div className="col-lg-5">
// //               <div
// //                 className="p-4 rounded-4 shadow-sm"
// //                 style={{
// //                   backgroundColor: "#ffffff",
// //                   borderTop: `5px solid ${accentColor}`
// //                 }}
// //               >
// //                 <h4>{companyName}</h4>
// //                 <p className="mb-0">
// //                   {company.tagline ||
// //                     "Quality, trust and excellence."}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Founder */}
// //       {(branding.founderName ||
// //         branding.founderBio ||
// //         getImageUrl(branding.founderPhoto)) && (
// //         <section
// //           style={{ backgroundColor: "#ffffff" }}
// //         >
// //           <div className="container">
// //             <div className="row align-items-center g-4">
// //               <div className="col-md-4 text-center">
// //                 {getImageUrl(branding.founderPhoto) ? (
// //                   <img
// //                     src={getImageUrl(branding.founderPhoto)}
// //                     alt={branding.founderName || "Founder"}
// //                     className="rounded-circle shadow"
// //                     style={{
// //                       width: 220,
// //                       height: 220,
// //                       objectFit: "cover"
// //                     }}
// //                   />
// //                 ) : (
// //                   <div
// //                     className="rounded-circle mx-auto d-flex align-items-center justify-content-center"
// //                     style={{
// //                       width: 180,
// //                       height: 180,
// //                       backgroundColor: primaryColor,
// //                       color: "#ffffff",
// //                       fontSize: 45
// //                     }}
// //                   >
// //                     {branding.founderName?.charAt(0) || "F"}
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="col-md-8">
// //                 <span style={{ color: primaryColor }}>
// //                   OUR LEADERSHIP
// //                 </span>

// //                 <h2 className="mt-2">
// //                   {branding.founderName || "Our Founder"}
// //                 </h2>

// //                 <p>
// //                   {branding.founderBio ||
// //                     "Our founder is committed to delivering quality and excellence."}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //       {/* Statistics */}
// //       <section
// //         style={{
// //           backgroundColor: secondaryColor,
// //           color: "#ffffff"
// //         }}
// //       >
// //         <div className="container">
// //           <h2 className="text-center mb-4">
// //             Our Achievements
// //           </h2>

// //           <div className="row g-4 text-center">
// //             {[
// //               {
// //                 label: "Projects Completed",
// //                 value: stats.totalProjects || 0
// //               },
// //               {
// //                 label: "Happy Clients",
// //                 value: stats.totalClients || 0
// //               },
// //               {
// //                 label: "Years of Experience",
// //                 value: stats.yearsOfExperience || 0
// //               }
// //             ].map((item) => (
// //               <div className="col-md-4" key={item.label}>
// //                 <div
// //                   className="p-4 rounded-4"
// //                   style={{
// //                     backgroundColor: "rgba(255,255,255,0.1)"
// //                   }}
// //                 >
// //                   <h2 style={{ color: accentColor }}>
// //                     {item.value}+
// //                   </h2>
// //                   <p className="mb-0">{item.label}</p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services */}
// //       <section id="premium-services">
// //         <div className="container">
// //           <h2 className="text-center mb-4">
// //             Our Premium Services
// //           </h2>

// //           <div className="row g-4">
// //             {services.length > 0 ? (
// //               services.map((service, index) => (
// //                 <div className="col-md-4" key={service.id || index}>
// //                   <div
// //                     className="service-card"
// //                     style={{
// //                       borderTop: `4px solid ${primaryColor}`
// //                     }}
// //                   >
// //                     <h4>
// //                       {typeof service === "string"
// //                         ? service
// //                         : service.name || service.title}
// //                     </h4>

// //                     <p className="mb-0">
// //                       {typeof service === "object"
// //                         ? service.description
// //                         : ""}
// //                     </p>
// //                   </div>
// //                 </div>
// //               ))
// //             ) : (
// //               <div className="col-12 text-center">
// //                 No services added yet.
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Portfolio */}
// //       <section
// //         id="premium-portfolio"
// //         style={{ backgroundColor: "#ffffff" }}
// //       >
// //         <div className="container">
// //           <h2 className="text-center mb-4">
// //             Our Portfolio
// //           </h2>

// //           <div className="row g-4">
// //             {portfolio.length > 0 ? (
// //               portfolio.map((project, index) => (
// //                 <div className="col-md-4" key={project.id || index}>
// //                   <div className="portfolio-card">
// //                     <h4>
// //                       {typeof project === "string"
// //                         ? project
// //                         : project.name || project.title}
// //                     </h4>

// //                     <p className="mb-0">
// //                       {typeof project === "object"
// //                         ? project.description
// //                         : ""}
// //                     </p>
// //                   </div>
// //                 </div>
// //               ))
// //             ) : (
// //               <div className="col-12 text-center">
// //                 No portfolio projects added yet.
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Gallery */}
// //       {gallery.length > 0 && (
// //         <section>
// //           <div className="container">
// //             <h2 className="text-center mb-4">
// //               Our Gallery
// //             </h2>

// //             <div className="row g-3">
// //               {gallery.map((image, index) => {
// //                 const imageUrl = getImageUrl(image);

// //                 return imageUrl ? (
// //                   <div
// //                     className="col-6 col-md-4"
// //                     key={image.id || index}
// //                   >
// //                     <img
// //                       src={imageUrl}
// //                       alt={`Gallery ${index + 1}`}
// //                       className="gallery-image shadow-sm"
// //                     />
// //                   </div>
// //                 ) : null;
// //               })}
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //       {/* Reviews */}
// //       <section
// //         style={{ backgroundColor: "#ffffff" }}
// //       >
// //         <div className="container">
// //           <h2 className="text-center mb-4">
// //             Client Testimonials
// //           </h2>

// //           <div className="row g-4">
// //             {reviews.length > 0 ? (
// //               reviews.map((review, index) => (
// //                 <div className="col-md-4" key={review.id || index}>
// //                   <div
// //                     className="review-card"
// //                     style={{
// //                       borderBottom: `4px solid ${accentColor}`
// //                     }}
// //                   >
// //                     <p>
// //                       "{typeof review === "string"
// //                         ? review
// //                         : review.comment || review.review || ""}"
// //                     </p>

// //                     <h6 className="mb-0">
// //                       {typeof review === "object"
// //                         ? review.name || review.customerName || "Customer"
// //                         : "Customer"}
// //                     </h6>
// //                   </div>
// //                 </div>
// //               ))
// //             ) : (
// //               <div className="col-12 text-center">
// //                 Customer testimonials will appear here.
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Contact */}
// //       <section
// //         id="premium-contact"
// //         style={{
// //           backgroundColor: secondaryColor,
// //           color: "#ffffff"
// //         }}
// //       >
// //         <div className="container">
// //           <h2 className="text-center mb-4">
// //             Get In Touch
// //           </h2>

// //           <div className="row g-4">
// //             <div className="col-md-6">
// //               <h4>{companyName}</h4>

// //               <p>
// //                 <strong>Phone:</strong>{" "}
// //                 {contact.phone || "Not provided"}
// //               </p>

// //               <p>
// //                 <strong>Email:</strong>{" "}
// //                 {contact.email || "Not provided"}
// //               </p>

// //               <p>
// //                 <strong>Address:</strong>{" "}
// //                 {contact.address || "Not provided"}
// //               </p>

// //               {contact.website && (
// //                 <p>
// //                   <strong>Website:</strong>{" "}
// //                   <a
// //                     href={contact.website}
// //                     target="_blank"
// //                     rel="noreferrer"
// //                     style={{ color: "#ffffff" }}
// //                   >
// //                     Visit Website
// //                   </a>
// //                 </p>
// //               )}

// //               <div className="d-flex flex-wrap gap-3">
// //                 {Object.entries(contact.socialLinks || {}).map(
// //                   ([platform, url]) =>
// //                     url ? (
// //                       <a
// //                         key={platform}
// //                         href={url}
// //                         target="_blank"
// //                         rel="noreferrer"
// //                         style={{ color: accentColor }}
// //                       >
// //                         {platform}
// //                       </a>
// //                     ) : null
// //                 )}
// //               </div>
// //             </div>

// //             <div className="col-md-6">
// //               {mapUrl ? (
// //                 <iframe
// //                   title="Business Location"
// //                   src={mapUrl}
// //                   loading="lazy"
// //                   referrerPolicy="no-referrer-when-downgrade"
// //                   allowFullScreen
// //                 />
// //               ) : (
// //                 <div
// //                   className="p-4 rounded"
// //                   style={{
// //                     backgroundColor: "rgba(255,255,255,0.1)"
// //                   }}
// //                 >
// //                   <p className="mb-0">
// //                     Add a Google Maps link to display your business location.
// //                   </p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer
// //         style={{
// //           backgroundColor: "#111827",
// //           color: "#ffffff"
// //         }}
// //       >
// //         <div className="container">
// //           <h5>{companyName}</h5>

// //           <p className="mb-0">
// //             © {new Date().getFullYear()} {companyName}.
// //             All rights reserved.
// //           </p>
// //         </div>
// //       </footer>

// //       {/* Premium Visual Effects */}
// //       <style>{`
// //         .premium-template {
// //           scroll-behavior: smooth;
// //         }

// //         .premium-template .service-card,
// //         .premium-template .portfolio-card,
// //         .premium-template .review-card {
// //           transition: transform 0.25s ease, box-shadow 0.25s ease;
// //         }

// //         .premium-template .service-card:hover,
// //         .premium-template .portfolio-card:hover,
// //         .premium-template .review-card:hover {
// //           transform: translateY(-6px);
// //           box-shadow: 0 12px 28px rgba(0,0,0,0.12);
// //         }

// //         .premium-template a {
// //           text-decoration: none;
// //         }

// //         .premium-template .gallery-image {
// //           transition: transform 0.25s ease;
// //         }

// //         .premium-template .gallery-image:hover {
// //           transform: scale(1.02);
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }

// // export default PremiumTemplate;


// function PremiumTemplate({ business, theme }) {
//   const company = business?.companyInfo || {};
//   const branding = business?.brandingFounder || {};
//   const servicesData = business?.servicesPortfolio || {};
//   const stats = business?.businessStats || {};
//   const reviewsData = business?.reviewsTestimonials || {};
//   const contact = business?.contactDetails || {};

//   const services = servicesData.services || [];
//   const portfolio = servicesData.portfolio || [];
//   const gallery = servicesData.gallery || [];
//   const reviews = reviewsData.reviews || [];

//   const companyName = company.companyName || "Your Business";
//   const primary = theme?.primaryColor || "#172B4D";
//   const secondary = theme?.secondaryColor || "#F3F0E9";
//   const accent = theme?.accentColor || "#C49A55";
//   const background = theme?.backgroundColor || "#FFFFFF";
//   const textColor = theme?.textColor || "#263445";

//   const getImageUrl = (image) => {
//     if (!image) return "";
//     if (typeof image === "string") return image;
//     return image.url || image.preview || "";
//   };

//   const logoUrl = getImageUrl(branding.logo);
//   const founderPhoto = getImageUrl(branding.founderPhoto);

//   const serviceName = (service) =>
//     typeof service === "string"
//       ? service
//       : service?.name || service?.title || "Our Service";

//   const serviceDescription = (service) =>
//     typeof service === "string"
//       ? "Professional solutions designed to deliver quality and value."
//       : service?.description || "Professional solutions designed to deliver quality and value.";

//   const projectName = (project) =>
//     typeof project === "string"
//       ? project
//       : project?.name || project?.title || "Featured Project";

//   const projectDescription = (project) =>
//     typeof project === "string" ? "" : project?.description || "";

//   const sectionStyle = {
//     maxWidth: "1200px",
//     margin: "auto",
//     padding: "90px 24px"
//   };

//   const headingStyle = {
//     color: primary,
//     fontSize: "clamp(32px, 4vw, 46px)",
//     fontWeight: 800,
//     letterSpacing: "-1.5px"
//   };

//   const labelStyle = {
//     color: accent,
//     fontSize: "12px",
//     fontWeight: 800,
//     letterSpacing: "3px",
//     textTransform: "uppercase"
//   };

//   return (
//     <div
//       style={{
//         background: background,
//         color: textColor,
//         fontFamily: theme?.fontFamily || "Arial, sans-serif",
//         minHeight: "100vh",
//         overflow: "hidden"
//       }}
//     >
//       {/* Premium Navigation */}
//       <nav
//         className="navbar navbar-expand-lg navbar-dark sticky-top px-lg-5 py-3"
//         style={{ background: primary }}
//       >
//         <div className="container-fluid">
//           <a
//             className="navbar-brand d-flex align-items-center gap-2 fw-bold"
//             href="#premium-home"
//             style={{ color: "#ffffff", fontSize: "22px" }}
//           >
//             {logoUrl && (
//               <img
//                 src={logoUrl}
//                 alt="Business logo"
//                 style={{
//                   width: "43px",
//                   height: "43px",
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
//             data-bs-target="#premiumNavbar"
//             aria-controls="premiumNavbar"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon" />
//           </button>

//           <div className="collapse navbar-collapse" id="premiumNavbar">
//             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
//               {[
//                 ["Home", "#premium-home"],
//                 ["About", "#premium-about"],
//                 ["Services", "#premium-services"],
//                 ["Portfolio", "#premium-portfolio"],
//                 ["Reviews", "#premium-reviews"],
//                 ["Contact", "#premium-contact"]
//               ].map(([label, link]) => (
//                 <a
//                   key={label}
//                   href={link}
//                   className="nav-link"
//                   style={{
//                     color: "#e8eaf0",
//                     fontSize: "13px",
//                     fontWeight: 600
//                   }}
//                 >
//                   {label}
//                 </a>
//               ))}

//               <a
//                 href="#premium-contact"
//                 className="btn rounded-pill px-4 py-2 ms-lg-2"
//                 style={{
//                   background: accent,
//                   color: primary,
//                   fontWeight: 800
//                 }}
//               >
//                 Contact Us
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Premium Hero */}
//       <section
//         id="premium-home"
//         style={{
//           background: theme?.heroGradient ||
//             `linear-gradient(125deg, ${primary}, #080F20)`,
//           color: "#ffffff",
//           position: "relative",
//           overflow: "hidden"
//         }}
//       >
//         <div
//           className="container"
//           style={{
//             maxWidth: "1250px",
//             padding: "105px 24px",
//             minHeight: "590px"
//           }}
//         >
//           <div className="row align-items-center g-5">
//             <div className="col-lg-7">
//               <div
//                 className="d-inline-flex align-items-center gap-2 mb-4"
//                 style={{
//                   color: accent,
//                   letterSpacing: "3px",
//                   fontWeight: 800,
//                   fontSize: "12px"
//                 }}
//               >
//                 <span style={{ width: "35px", height: "2px", background: accent }} />
//                 EXCELLENCE BEYOND EXPECTATIONS
//               </div>

//               <h1
//                 className="fw-bold mb-4"
//                 style={{
//                   fontSize: "clamp(43px, 6vw, 72px)",
//                   lineHeight: 1.08,
//                   letterSpacing: "-2px"
//                 }}
//               >
//                 {companyName}
//               </h1>

//               <h4
//                 className="fw-semibold mb-4"
//                 style={{
//                   color: accent,
//                   lineHeight: 1.5,
//                   maxWidth: "600px"
//                 }}
//               >
//                 {company.tagline || theme?.heroDescription || "Creating exceptional experiences through quality and innovation."}
//               </h4>

//               <p
//                 style={{
//                   color: "rgba(255,255,255,0.78)",
//                   lineHeight: 1.9,
//                   maxWidth: "580px",
//                   fontSize: "16px"
//                 }}
//               >
//                 {company.aboutCompany ||
//                   "Discover a business built around expertise, thoughtful service, and a commitment to delivering outstanding results."}
//               </p>

//               <div className="d-flex flex-wrap gap-3 mt-5">
//                 <a
//                   href="#premium-services"
//                   className="btn rounded-pill px-4 py-3 fw-bold"
//                   style={{
//                     background: accent,
//                     color: primary
//                   }}
//                 >
//                   Discover Our Services →
//                 </a>

//                 <a
//                   href="#premium-about"
//                   className="btn rounded-pill px-4 py-3"
//                   style={{
//                     border: "1px solid rgba(255,255,255,0.55)",
//                     color: "#ffffff"
//                   }}
//                 >
//                   Explore Our Story
//                 </a>
//               </div>
//             </div>

//             <div className="col-lg-5">
//               <div
//                 style={{
//                   padding: "12px",
//                   border: `1px solid ${accent}`,
//                   borderRadius: "22px",
//                   background: "rgba(255,255,255,0.08)"
//                 }}
//               >
//                 {founderPhoto ? (
//                   <img
//                     src={founderPhoto}
//                     alt={branding.founderName || "Business founder"}
//                     className="w-100"
//                     style={{
//                       height: "370px",
//                       objectFit: "cover",
//                       borderRadius: "15px"
//                     }}
//                   />
//                 ) : (
//                   <div
//                     className="d-flex flex-column align-items-center justify-content-center text-center"
//                     style={{
//                       height: "370px",
//                       background: "rgba(255,255,255,0.08)",
//                       borderRadius: "15px"
//                     }}
//                   >
//                     <div style={{ fontSize: "90px", color: accent }}>✦</div>
//                     <h3 className="fw-bold mt-3">{companyName}</h3>
//                     <p style={{ color: "#e5e7eb" }}>
//                       A Commitment to Excellence
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Statistics */}
//       <section
//         style={{
//           background: secondary,
//           borderBottom: "1px solid #e7e1d5"
//         }}
//       >
//         <div className="container" style={{ maxWidth: "1150px", padding: "42px 24px" }}>
//           <div className="row g-3 text-center">
//             {[
//               { value: stats.totalProjects, label: "Projects Completed" },
//               { value: stats.totalClients, label: "Happy Clients" },
//               { value: stats.yearsOfExperience, label: "Years of Experience" }
//             ].map((item) => (
//               <div className="col-4" key={item.label}>
//                 <h2
//                   className="fw-bold mb-2"
//                   style={{
//                     color: primary,
//                     fontSize: "clamp(25px, 4vw, 40px)"
//                   }}
//                 >
//                   {Number(item.value) || 0}+
//                 </h2>
//                 <p
//                   className="mb-0"
//                   style={{ color: "#64748b", fontSize: "13px" }}
//                 >
//                   {item.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* About */}
//       <section id="premium-about">
//         <div style={sectionStyle}>
//           <div className="row align-items-center g-5">
//             <div className="col-lg-5">
//               <span style={labelStyle}>Our Story</span>

//               <h2 className="mt-3 mb-4" style={headingStyle}>
//                 Creating Value Through Quality and Innovation
//               </h2>

//               <div
//                 style={{
//                   width: "75px",
//                   height: "4px",
//                   background: accent
//                 }}
//               />
//             </div>

//             <div className="col-lg-7">
//               <p
//                 style={{
//                   color: "#64748b",
//                   fontSize: "16px",
//                   lineHeight: 2
//                 }}
//               >
//                 {company.aboutCompany ||
//                   `${companyName} is built on a commitment to quality, trust, and customer satisfaction. Our focus is on delivering meaningful solutions and creating long-lasting relationships.`}
//               </p>

//               <div className="row g-3 mt-3">
//                 {["Quality", "Innovation", "Trust"].map((item) => (
//                   <div className="col-4" key={item}>
//                     <div
//                       className="p-3 text-center"
//                       style={{
//                         background: secondary,
//                         borderRadius: "12px",
//                         color: primary,
//                         fontWeight: 700
//                       }}
//                     >
//                       <div style={{ color: accent, fontSize: "21px" }}>✦</div>
//                       {item}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Founder */}
//       {(branding.founderName || branding.founderBio || founderPhoto) && (
//         <section style={{ background: primary, color: "#ffffff" }}>
//           <div style={sectionStyle}>
//             <div className="row align-items-center justify-content-center g-5">
//               <div className="col-md-4 text-center">
//                 {founderPhoto ? (
//                   <img
//                     src={founderPhoto}
//                     alt={branding.founderName || "Founder"}
//                     className="img-fluid"
//                     style={{
//                       width: "260px",
//                       height: "300px",
//                       objectFit: "cover",
//                       borderRadius: "18px",
//                       border: `3px solid ${accent}`
//                     }}
//                   />
//                 ) : (
//                   <div
//                     className="mx-auto d-flex align-items-center justify-content-center"
//                     style={{
//                       width: "230px",
//                       height: "230px",
//                       border: `2px solid ${accent}`,
//                       borderRadius: "50%",
//                       fontSize: "75px"
//                     }}
//                   >
//                     👤
//                   </div>
//                 )}
//               </div>

//               <div className="col-md-7">
//                 <span style={labelStyle}>Leadership</span>

//                 <h2 className="fw-bold mt-3 mb-3" style={{ fontSize: "38px" }}>
//                   Meet Our Founder
//                 </h2>

//                 <h4 style={{ color: accent }}>
//                   {branding.founderName || "Our Founder"}
//                 </h4>

//                 <p
//                   className="mt-3 mb-0"
//                   style={{ color: "#dbe3ed", lineHeight: 1.9 }}
//                 >
//                   {branding.founderBio ||
//                     `${companyName} is driven by a vision of quality, innovation, and outstanding customer experiences.`}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Services */}
//       <section id="premium-services" style={{ background: "#faf9f6" }}>
//         <div style={sectionStyle}>
//           <div className="text-center mb-5">
//             <span style={labelStyle}>What We Offer</span>

//             <h2 className="mt-3" style={headingStyle}>
//               Our Exclusive Services
//             </h2>

//             <p className="text-secondary mt-3">
//               Thoughtfully designed solutions for your requirements.
//             </p>
//           </div>

//           <div className="row g-4">
//             {(services.length ? services : [
//               { name: "Premium Solutions", description: "Quality solutions delivered with care and expertise." },
//               { name: "Expert Consultation", description: "Professional guidance to help you make informed decisions." },
//               { name: "Dedicated Support", description: "Responsive support focused on your satisfaction." }
//             ]).map((service, index) => (
//               <div className="col-md-6 col-lg-4" key={service?.id || index}>
//                 <div
//                   className="h-100 p-4"
//                   style={{
//                     background: "#ffffff",
//                     border: "1px solid #eee8dc",
//                     borderRadius: "17px",
//                     boxShadow: "0 12px 35px rgba(30,40,55,0.05)"
//                   }}
//                 >
//                   <div
//                     style={{
//                       color: accent,
//                       fontSize: "30px",
//                       marginBottom: "22px"
//                     }}
//                   >
//                     ✦
//                   </div>

//                   <h5 className="fw-bold mb-3" style={{ color: primary }}>
//                     {serviceName(service)}
//                   </h5>

//                   <p
//                     className="mb-0"
//                     style={{ color: "#64748b", lineHeight: 1.9 }}
//                   >
//                     {serviceDescription(service)}
//                   </p>

//                   <div
//                     className="mt-4"
//                     style={{
//                       width: "45px",
//                       height: "3px",
//                       background: accent
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Portfolio */}
//       <section id="premium-portfolio">
//         <div style={sectionStyle}>
//           <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-5">
//             <div>
//               <span style={labelStyle}>Our Work</span>
//               <h2 className="mt-3 mb-0" style={headingStyle}>
//                 Featured Projects
//               </h2>
//             </div>

//             <p className="text-secondary mb-1">
//               Experience the quality of our work.
//             </p>
//           </div>

//           <div className="row g-4">
//             {portfolio.length ? (
//               portfolio.map((project, index) => (
//                 <div className="col-md-6 col-lg-4" key={project?.id || index}>
//                   <div
//                     className="h-100 p-4"
//                     style={{
//                       background: secondary,
//                       borderRadius: "16px",
//                       borderBottom: `4px solid ${accent}`
//                     }}
//                   >
//                     <span
//                       style={{
//                         color: accent,
//                         fontWeight: 800,
//                         letterSpacing: "2px",
//                         fontSize: "12px"
//                       }}
//                     >
//                       FEATURED PROJECT 0{index + 1}
//                     </span>

//                     <h5 className="fw-bold mt-3" style={{ color: primary }}>
//                       {projectName(project)}
//                     </h5>

//                     <p className="text-secondary mb-0" style={{ lineHeight: 1.8 }}>
//                       {projectDescription(project)}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-12">
//                 <div
//                   className="text-center p-5"
//                   style={{
//                     background: secondary,
//                     borderRadius: "16px"
//                   }}
//                 >
//                   <h5 className="fw-bold" style={{ color: primary }}>
//                     Our Featured Work
//                   </h5>
//                   <p className="text-secondary mb-0">
//                     Add portfolio projects to showcase your work here.
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Gallery */}
//       {gallery.some((image) => getImageUrl(image)) && (
//         <section style={{ background: secondary }}>
//           <div style={sectionStyle}>
//             <div className="text-center mb-5">
//               <span style={labelStyle}>Visual Showcase</span>
//               <h2 className="mt-3" style={headingStyle}>
//                 Our Gallery
//               </h2>
//             </div>

//             <div className="row g-3">
//               {gallery.map((image, index) => {
//                 const imageUrl = getImageUrl(image);
//                 if (!imageUrl) return null;

//                 return (
//                   <div className="col-md-4 col-sm-6" key={image?.id || index}>
//                     <img
//                       src={imageUrl}
//                       alt={`Business gallery ${index + 1}`}
//                       className="w-100"
//                       style={{
//                         height: "270px",
//                         objectFit: "cover",
//                         borderRadius: "15px"
//                       }}
//                     />
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Testimonials */}
//       <section id="premium-reviews">
//         <div style={sectionStyle}>
//           <div className="text-center mb-5">
//             <span style={labelStyle}>Client Experiences</span>

//             <h2 className="mt-3" style={headingStyle}>
//               Trusted by Our Customers
//             </h2>
//           </div>

//           <div className="row g-4">
//             {reviews.length ? (
//               reviews.map((review, index) => (
//                 <div className="col-md-4" key={review?.id || index}>
//                   <div
//                     className="h-100 p-4"
//                     style={{
//                       border: "1px solid #eee8dc",
//                       borderRadius: "16px",
//                       boxShadow: "0 10px 30px rgba(30,40,55,0.045)"
//                     }}
//                   >
//                     <div
//                       style={{
//                         color: accent,
//                         fontSize: "24px",
//                         letterSpacing: "3px"
//                       }}
//                     >
//                       ★★★★★
//                     </div>

//                     <p
//                       className="mt-3"
//                       style={{
//                         color: "#64748b",
//                         lineHeight: 1.9
//                       }}
//                     >
//                       “
//                       {typeof review === "string"
//                         ? review
//                         : review.comment || review.review || review.message || "Excellent service and a great experience."}
//                       ”
//                     </p>

//                     <h6 className="fw-bold mb-0" style={{ color: primary }}>
//                       {typeof review === "string"
//                         ? "Customer"
//                         : review.customerName || review.name || "Customer"}
//                     </h6>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-12 text-center">
//                 <p className="text-secondary">
//                   Customer testimonials will appear here when added.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section
//         id="premium-contact"
//         style={{ background: primary, color: "#ffffff" }}
//       >
//         <div style={sectionStyle}>
//           <div className="row g-5">
//             <div className="col-lg-5">
//               <span style={labelStyle}>Get in Touch</span>

//               <h2
//                 className="fw-bold mt-3 mb-4"
//                 style={{
//                   fontSize: "clamp(34px, 4vw, 45px)"
//                 }}
//               >
//                 Let's Create Something Exceptional Together
//               </h2>

//               <p style={{ color: "#dbe3ed", lineHeight: 1.9 }}>
//                 Connect with our team to discuss your requirements. We look forward to hearing from you.
//               </p>

//               {[
//                 { label: "Phone", value: contact.phone, icon: "☎" },
//                 { label: "Email", value: contact.email, icon: "✉" },
//                 { label: "Address", value: contact.address, icon: "⌖" }
//               ].filter((item) => item.value).map((item) => (
//                 <div
//                   key={item.label}
//                   className="d-flex gap-3 align-items-center mt-4"
//                 >
//                   <div
//                     className="d-flex justify-content-center align-items-center"
//                     style={{
//                       width: "45px",
//                       height: "45px",
//                       borderRadius: "12px",
//                       background: "rgba(255,255,255,0.1)",
//                       color: accent,
//                       fontSize: "21px",
//                       flexShrink: 0
//                     }}
//                   >
//                     {item.icon}
//                   </div>

//                   <div>
//                     <div className="small" style={{ color: "#cbd5e1" }}>
//                       {item.label}
//                     </div>
//                     <div className="fw-semibold">{item.value}</div>
//                   </div>
//                 </div>
//               ))}

//               {contact.website && (
//                 <a
//                   href={
//                     contact.website.startsWith("http")
//                       ? contact.website
//                       : `https://${contact.website}`
//                   }
//                   target="_blank"
//                   rel="noreferrer"
//                   className="btn rounded-pill px-4 py-3 mt-4"
//                   style={{
//                     background: accent,
//                     color: primary,
//                     fontWeight: 800
//                   }}
//                 >
//                   Visit Our Website →
//                 </a>
//               )}
//             </div>

//             <div className="col-lg-7">
//               <div
//                 className="p-3"
//                 style={{
//                   background: "#ffffff",
//                   borderRadius: "18px"
//                 }}
//               >
//                 {contact.googleMapLink ? (
//                   <iframe
//                     title="Business Location"
//                     src={
//                       contact.googleMapLink.includes("/maps/embed")
//                         ? contact.googleMapLink
//                         : `https://maps.google.com/maps?q=${encodeURIComponent(contact.address || companyName)}&output=embed`
//                     }
//                     width="100%"
//                     height="400"
//                     style={{
//                       border: 0,
//                       borderRadius: "12px"
//                     }}
//                     loading="lazy"
//                     allowFullScreen
//                     referrerPolicy="no-referrer-when-downgrade"
//                   />
//                 ) : (
//                   <div
//                     className="d-flex flex-column align-items-center justify-content-center text-center"
//                     style={{
//                       minHeight: "400px",
//                       background: secondary,
//                       color: primary,
//                       borderRadius: "12px",
//                       padding: "30px"
//                     }}
//                   >
//                     <div style={{ fontSize: "50px" }}>⌖</div>
//                     <h5 className="fw-bold mt-3">Our Location</h5>
//                     <p className="text-secondary mb-0">
//                       Add a Google Maps link in your business form to show your location here.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Premium Footer */}
//       <footer
//         style={{
//           background: "#0A1425",
//           color: "#ffffff",
//           padding: "50px 24px 20px"
//         }}
//       >
//         <div className="container text-center">
//           <h3 className="fw-bold">{companyName}</h3>

//           <p style={{ color: "#cbd5e1" }}>
//             {company.tagline || "Excellence in every experience."}
//           </p>

//           <div className="d-flex justify-content-center flex-wrap gap-4 my-4">
//             {[
//               ["Home", "#premium-home"],
//               ["About", "#premium-about"],
//               ["Services", "#premium-services"],
//               ["Portfolio", "#premium-portfolio"],
//               ["Contact", "#premium-contact"]
//             ].map(([label, link]) => (
//               <a
//                 href={link}
//                 key={label}
//                 style={{
//                   color: "#dbe3ed",
//                   textDecoration: "none",
//                   fontSize: "14px"
//                 }}
//               >
//                 {label}
//               </a>
//             ))}
//           </div>

//           <div
//             style={{
//               borderTop: "1px solid rgba(255,255,255,0.13)",
//               paddingTop: "20px",
//               color: "#94a3b8",
//               fontSize: "13px"
//             }}
//           >
//             © {new Date().getFullYear()} {companyName}. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default PremiumTemplate;
function PremiumTemplate({ business, theme, design }) {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const stats = business?.businessStats || {};
  const data = business?.servicesPortfolio || {};
  const contact = business?.contactDetails || {};
  const reviews = business?.reviewsTestimonials?.reviews || [];

  const services = data.services || [];
  const portfolio = data.portfolio || [];
  const gallery = data.gallery || [];

  const c = {
    primary: "#315B58",
    dark: "#183331",
    bronze: "#B68D62",
    background: "#F3F0E8",
    surface: "#FFFEFA",
    text: "#263D39",
    muted: "#78827A",
    line: "#DED8CB"
  };

  const imageSrc = (image) =>
    typeof image === "string" ? image : image ? URL.createObjectURL(image) : "";

  const card = {
    background: c.surface,
    border: `1px solid ${c.line}`,
    padding: 25,
    height: "100%",
    boxShadow: "0 12px 30px rgba(24,51,49,.06)"
  };

  return (
    <div style={{
      background: c.background,
      color: c.text,
      fontFamily: "Georgia, serif",
      minHeight: "100vh"
    }}>
      <nav className="navbar navbar-expand-lg px-4 py-3"
        style={{ background: c.dark }}>
        <a href="#home" className="navbar-brand text-white fs-3">
          {company.companyName || "Your Business"}
        </a>
        <div className="ms-auto d-flex flex-wrap gap-3">
          {["about", "services", "gallery", "portfolio", "reviews", "contact"].map((id) => (
            <a key={id} href={`#${id}`} className="text-white text-decoration-none text-capitalize"
              style={{ fontSize: 14 }}>
              {id}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="px-4 py-5"
        style={{
          background: `linear-gradient(115deg, ${c.dark}, ${c.primary})`,
          color: "#fff"
        }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="small text-uppercase"
                style={{ color: "#DCC19D", letterSpacing: 4 }}>
                {company.industry || theme?.name || "A MORE REFINED EXPERIENCE"}
              </span>
              <h1 className="display-2 fw-bold my-4">
                {company.companyName || theme?.heroTitle || "Designed Around Excellence"}
              </h1>
              <p className="fs-5 mb-4" style={{ color: "#E4E8DD", lineHeight: 1.8 }}>
                {company.tagline || theme?.heroDescription || "Thoughtful service, lasting quality and an experience that feels different."}
              </p>
              <a href="#services" className="btn px-4 py-3"
                style={{ background: c.bronze, color: "#172B29", borderRadius: 0 }}>
                EXPLORE OUR EXPERIENCE
              </a>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="p-3"
                style={{ border: `1px solid ${c.bronze}` }}>
                {branding.logo ? (
                  <img src={imageSrc(branding.logo)} alt="Business logo"
                    className="w-100"
                    style={{ height: 260, objectFit: "contain", background: "#fff" }} />
                ) : (
                  <div className="d-flex align-items-center justify-content-center"
                    style={{ height: 260, fontSize: 90, color: "#DCC19D" }}>
                    {theme?.icon || "✧"}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-5">
            <span className="small text-uppercase fw-bold"
              style={{ color: c.bronze, letterSpacing: 3 }}>Our Philosophy</span>
            <h2 className="display-5 fw-bold mt-3">Quality in Every Detail.</h2>
          </div>
          <div className="col-lg-7">
            <p className="fs-5" style={{ color: c.muted, lineHeight: 2 }}>
              {company.aboutCompany || "We believe that meaningful results come from attention to detail, thoughtful planning and a commitment to quality."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: c.dark, color: "#fff" }}>
        <div className="container">
          <div className="text-center mb-4">
            <span className="small text-uppercase"
              style={{ color: "#DCC19D", letterSpacing: 3 }}>A record of progress</span>
            <h2 className="display-5 fw-bold mt-2">Our Achievements</h2>
          </div>
          <div className="row g-3 text-center">
            {[
              ["Projects", stats.totalProjects],
              ["Clients", stats.totalClients],
              ["Years", stats.yearsOfExperience]
            ].map(([label, value]) => (
              <div className="col-md-4" key={label}>
                <div className="p-4 h-100"
                  style={{ border: "1px solid #536B64" }}>
                  <h2 className="display-4" style={{ color: "#DCC19D" }}>
                    {value || "—"}{value ? "+" : ""}
                  </h2>
                  <p className="mb-0 text-uppercase small">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {branding.founderName && (
        <section className="py-5" style={{ background: "#E8E2D5" }}>
          <div className="container">
            <div className="row align-items-center justify-content-center g-4">
              <div className="col-md-4 text-center">
                {branding.founderPhoto ? (
                  <img src={imageSrc(branding.founderPhoto)} alt="Founder"
                    style={{ width: 240, height: 270, objectFit: "cover" }} />
                ) : <div style={{ fontSize: 90 }}>👤</div>}
              </div>
              <div className="col-md-6">
                <span className="small text-uppercase"
                  style={{ color: c.bronze, letterSpacing: 3 }}>The person behind the vision</span>
                <h2 className="display-6 fw-bold mt-2">{branding.founderName}</h2>
                <p style={{ color: c.muted, lineHeight: 1.9 }}>{branding.founderBio}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="services" className="container py-5">
        <div className="text-center mb-5">
          <span className="small text-uppercase fw-bold"
            style={{ color: c.bronze, letterSpacing: 3 }}>What we do</span>
          <h2 className="display-5 fw-bold mt-2">Considered Services</h2>
        </div>
        <div className="row g-4">
          {services.length ? services.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div style={card}>
                <span style={{ color: c.bronze, fontSize: 28 }}>✧</span>
                <h4 className="fw-bold mt-3">{item.title || item.name || item}</h4>
                <p className="mb-0" style={{ color: c.muted, lineHeight: 1.8 }}>
                  {item.description || "A thoughtful approach with quality at its centre."}
                </p>
              </div>
            </div>
          )) : <p className="text-center text-muted">Services will appear here.</p>}
        </div>
      </section>

      {gallery.length > 0 && (
        <section id="gallery" className="py-5" style={{ background: "#E8E2D5" }}>
          <div className="container">
            <div className="text-center mb-4">
              <span className="small text-uppercase" style={{ color: c.bronze, letterSpacing: 3 }}>
                A closer look
              </span>
              <h2 className="display-5 fw-bold mt-2">Gallery</h2>
            </div>
            <div className="row g-3">
              {gallery.map((item, index) => (
                <div className="col-md-4" key={index}>
                  <img src={imageSrc(item)} alt={`Gallery ${index + 1}`}
                    className="w-100"
                    style={{ height: 250, objectFit: "cover", border: "5px solid #FFFEFA" }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.length > 0 && (
        <section id="portfolio" className="container py-5">
          <div className="text-center mb-4">
            <span className="small text-uppercase" style={{ color: c.bronze, letterSpacing: 3 }}>
              Selected projects
            </span>
            <h2 className="display-5 fw-bold mt-2">Our Portfolio</h2>
          </div>
          <div className="row g-3">
            {portfolio.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div style={card}>
                  <h4 className="fw-bold">{item.title || item.projectName || `Project ${index + 1}`}</h4>
                  <p className="mb-0" style={{ color: c.muted }}>
                    {item.description || "A carefully completed project."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="py-5" style={{ background: "#E8E2D5" }}>
          <div className="container">
            <h2 className="display-5 fw-bold text-center mb-4">Words From Our Clients</h2>
            <div className="row g-3">
              {reviews.map((review, index) => (
                <div className="col-md-4" key={index}>
                  <div style={card}>
                    <div style={{ color: c.bronze, fontSize: 22 }}>★★★★★</div>
                    <p className="mt-3">“{review.comment || review.review || "A wonderful experience."}”</p>
                    <strong>{review.customerName || review.name || "Customer"}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="py-5"
        style={{ background: c.dark, color: "#fff" }}>
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <span className="small text-uppercase"
                style={{ color: "#DCC19D", letterSpacing: 3 }}>Start a conversation</span>
              <h2 className="display-4 fw-bold mt-3">We Would Love to Hear From You.</h2>
            </div>
            <div className="col-lg-6">
              <p>Phone: {contact.phone || "Not provided"}</p>
              <p>Email: {contact.email || "Not provided"}</p>
              <p>Address: {contact.address || "Not provided"}</p>
              {contact.website && <p>Website: {contact.website}</p>}
              {contact.googleMapLink && (
                <a href={contact.googleMapLink} target="_blank" rel="noreferrer"
                  className="btn px-4 py-2 mt-2"
                  style={{ background: c.bronze, color: c.dark, borderRadius: 0 }}>
                  VIEW LOCATION
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center py-4"
        style={{ background: "#102523", color: "#E9E2D5" }}>
        <h5>{company.companyName || "Your Business"}</h5>
        <p className="mb-0">© {new Date().getFullYear()} • Crafted with care.</p>
      </footer>
    </div>
  );
}

export default PremiumTemplate;