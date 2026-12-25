
// // // function StandardTemplate({ business, theme }) {
// // //   const company = business?.companyInfo || {};
// // //   const branding = business?.brandingFounder || {};
// // //   const services = business?.servicesPortfolio?.services || [];
// // //   const stats = business?.businessStats || {};
// // //   const contact = business?.contactDetails || {};

// // //   const companyName = company.companyName || "Your Business";

// // //   const getImageUrl = (image) => {
// // //     if (!image) return "";
// // //     if (typeof image === "string") return image;
// // //     if (image.url) return image.url;
// // //     if (image.preview) return image.preview;
// // //     return "";
// // //   };

// // //   const logoUrl = getImageUrl(branding.logo);
// // //   const founderPhotoUrl = getImageUrl(branding.founderPhoto);

// // //   // Convert an ordinary Google Maps link into an embeddable URL.
// // //   const getMapEmbedUrl = (url) => {
// // //     if (!url) return "";

// // //     try {
// // //       const parsedUrl = new URL(url);

// // //       if (
// // //         parsedUrl.hostname === "maps.app.goo.gl" ||
// // //         parsedUrl.hostname === "goo.gl"
// // //       ) {
// // //         return "";
// // //       }

// // //       if (
// // //         parsedUrl.hostname.includes("google.com") &&
// // //         parsedUrl.pathname.includes("/maps/embed")
// // //       ) {
// // //         return url;
// // //       }

// // //       const query =
// // //         parsedUrl.searchParams.get("q") ||
// // //         parsedUrl.searchParams.get("query");

// // //       const searchText = query || url;

// // //       return `https://maps.google.com/maps?q=${encodeURIComponent(
// // //         searchText
// // //       )}&output=embed`;
// // //     } catch {
// // //       return `https://maps.google.com/maps?q=${encodeURIComponent(
// // //         url
// // //       )}&output=embed`;
// // //     }
// // //   };

// // //   const mapUrl = getMapEmbedUrl(contact.googleMapLink);

// // //   return (
// // //     <div
// // //       className="standard-website"
// // //       style={{
// // //         backgroundColor: theme.backgroundColor,
// // //         color: theme.textColor,
// // //         fontFamily: theme.fontFamily,
// // //         minHeight: "100vh"
// // //       }}
// // //     >
// // //       {/* Navbar */}
// // //       <nav
// // //         className="navbar navbar-expand-lg navbar-dark px-4 py-3"
// // //         style={{ backgroundColor: theme.primaryColor }}
// // //       >
// // //         <div className="container-fluid">
// // //           <a className="navbar-brand fw-bold" href="#home">
// // //             {logoUrl && (
// // //               <img
// // //                 src={logoUrl}
// // //                 alt="Company Logo"
// // //                 style={{
// // //                   width: "40px",
// // //                   height: "40px",
// // //                   objectFit: "contain",
// // //                   marginRight: "10px"
// // //                 }}
// // //               />
// // //             )}
// // //             {companyName}
// // //           </a>

// // //           <button
// // //             className="navbar-toggler"
// // //             type="button"
// // //             data-bs-toggle="collapse"
// // //             data-bs-target="#standardNavbar"
// // //             aria-controls="standardNavbar"
// // //             aria-expanded="false"
// // //             aria-label="Toggle navigation"
// // //           >
// // //             <span className="navbar-toggler-icon"></span>
// // //           </button>

// // //           <div
// // //             className="collapse navbar-collapse"
// // //             id="standardNavbar"
// // //           >
// // //             <div className="navbar-nav ms-auto">
// // //               <a href="#home" className="nav-link text-white">Home</a>
// // //               <a href="#about" className="nav-link text-white">About</a>
// // //               <a href="#services" className="nav-link text-white">Services</a>
// // //               <a href="#founder" className="nav-link text-white">Founder</a>
// // //               <a href="#contact" className="nav-link text-white">Contact</a>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </nav>

// // //       {/* Hero */}
// // //       <section
// // //         id="home"
// // //         className="text-center py-5 px-3"
// // //         style={{
// // //           background: theme.heroGradient,
// // //           color: "#ffffff",
// // //           minHeight: "350px",
// // //           display: "flex",
// // //           flexDirection: "column",
// // //           justifyContent: "center",
// // //           alignItems: "center"
// // //         }}
// // //       >
// // //         <h1 className="display-4 fw-bold">{companyName}</h1>

// // //         <p className="lead mt-3">
// // //           {company.tagline || theme.heroDescription}
// // //         </p>

// // //         <a href="#services" className="btn btn-light btn-lg mt-3">
// // //           Explore Our Services
// // //         </a>
// // //       </section>

// // //       {/* About */}
// // //       <section id="about" className="container py-5">
// // //         <h2
// // //           className="text-center mb-4"
// // //           style={{ color: theme.primaryColor }}
// // //         >
// // //           About Our Company
// // //         </h2>

// // //         <p className="text-center mx-auto" style={{ maxWidth: "850px" }}>
// // //           {company.aboutCompany ||
// // //             "We provide professional and reliable services to our customers."}
// // //         </p>
// // //       </section>

// // //       {/* Services */}
// // //       <section
// // //         id="services"
// // //         className="py-5"
// // //         style={{ backgroundColor: theme.secondaryColor }}
// // //       >
// // //         <div className="container">
// // //           <h2
// // //             className="text-center mb-4"
// // //             style={{ color: theme.primaryColor }}
// // //           >
// // //             Our Services
// // //           </h2>

// // //           <div className="row">
// // //             {services.length > 0 ? (
// // //               services.map((service, index) => (
// // //                 <div className="col-md-4 mb-3" key={service.id || index}>
// // //                   <div className="card h-100 shadow-sm border-0">
// // //                     <div className="card-body text-center p-4">
// // //                       <h5>
// // //                         {typeof service === "string"
// // //                           ? service
// // //                           : service.name || service.title || "Our Service"}
// // //                       </h5>

// // //                       <p>
// // //                         {typeof service === "string"
// // //                           ? "Quality service for our customers."
// // //                           : service.description ||
// // //                             "Quality service for our customers."}
// // //                       </p>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               ))
// // //             ) : (
// // //               <p className="text-center">Services will appear here.</p>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Statistics */}
// // //       <section className="container py-5">
// // //         <h2
// // //           className="text-center mb-4"
// // //           style={{ color: theme.primaryColor }}
// // //         >
// // //           Our Business Statistics
// // //         </h2>

// // //         <div className="row text-center">
// // //           {[
// // //             {
// // //               label: "Projects",
// // //               value: stats.totalProjects
// // //             },
// // //             {
// // //               label: "Clients",
// // //               value: stats.totalClients
// // //             },
// // //             {
// // //               label: "Years of Experience",
// // //               value: stats.yearsOfExperience
// // //             }
// // //           ].map((item) => (
// // //             <div className="col-md-4 mb-3" key={item.label}>
// // //               <div className="card shadow-sm border-0 p-4 h-100">
// // //                 <h2 style={{ color: theme.primaryColor }}>
// // //                   {Number(item.value) || 0}+
// // //                 </h2>
// // //                 <p className="mb-0">{item.label}</p>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       {/* Founder */}
// // //       <section
// // //         id="founder"
// // //         className="py-5"
// // //         style={{ backgroundColor: theme.secondaryColor }}
// // //       >
// // //         <div className="container">
// // //           <h2
// // //             className="text-center mb-4"
// // //             style={{ color: theme.primaryColor }}
// // //           >
// // //             Meet Our Founder
// // //           </h2>

// // //           <div className="row justify-content-center align-items-center">
// // //             <div className="col-md-4 text-center mb-3">
// // //               {founderPhotoUrl ? (
// // //                 <img
// // //                   src={founderPhotoUrl}
// // //                   alt={branding.founderName || "Founder"}
// // //                   className="img-fluid rounded-circle shadow"
// // //                   style={{
// // //                     width: "190px",
// // //                     height: "190px",
// // //                     objectFit: "cover"
// // //                   }}
// // //                 />
// // //               ) : (
// // //                 <div className="display-1">👤</div>
// // //               )}
// // //             </div>

// // //             <div className="col-md-6">
// // //               <h3>{branding.founderName || "Founder Name"}</h3>
// // //               <p>
// // //                 {branding.founderBio ||
// // //                   "Our founder is committed to providing excellent services."}
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Contact and Map */}
// // //       <section id="contact" className="container py-5">
// // //         <h2
// // //           className="text-center mb-4"
// // //           style={{ color: theme.primaryColor }}
// // //         >
// // //           Contact Us
// // //         </h2>

// // //         <div className="row">
// // //           <div className="col-md-6 mb-4">
// // //             <p>
// // //               <strong>Phone:</strong>{" "}
// // //               {contact.phone || "Not provided"}
// // //             </p>

// // //             <p>
// // //               <strong>Email:</strong>{" "}
// // //               {contact.email || "Not provided"}
// // //             </p>

// // //             <p>
// // //               <strong>Address:</strong>{" "}
// // //               {contact.address || "Not provided"}
// // //             </p>

// // //             {contact.website && (
// // //               <p>
// // //                 <strong>Website:</strong>{" "}
// // //                 <a href={contact.website} target="_blank" rel="noreferrer">
// // //                   {contact.website}
// // //                 </a>
// // //               </p>
// // //             )}
// // //           </div>

// // //           <div className="col-md-6">
// // //             {mapUrl ? (
// // //               <iframe
// // //                 title="Business Location"
// // //                 src={mapUrl}
// // //                 width="100%"
// // //                 height="250"
// // //                 style={{ border: 0 }}
// // //                 loading="lazy"
// // //                 allowFullScreen
// // //                 referrerPolicy="no-referrer-when-downgrade"
// // //               />
// // //             ) : (
// // //               <p className="text-muted">
// // //                 Add a standard Google Maps link to display your location.
// // //                 Shortened maps.app.goo.gl links need a full Google Maps URL.
// // //               </p>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Footer */}
// // //       <footer
// // //         className="text-center py-4"
// // //         style={{
// // //           backgroundColor: theme.primaryColor,
// // //           color: "#ffffff"
// // //         }}
// // //       >
// // //         © {new Date().getFullYear()} {companyName}. All rights reserved.
// // //       </footer>
// // //     </div>
// // //   );
// // // }

// // // export default StandardTemplate;

// // function StandardTemplate({ business, theme }) {
// //   const company = business?.companyInfo || {};
// //   const branding = business?.brandingFounder || {};
// //   const services = business?.servicesPortfolio?.services || [];
// //   const stats = business?.businessStats || {};
// //   const contact = business?.contactDetails || {};

// //   const companyName = company.companyName || "Your Business";
// //   const primary = theme?.primaryColor || "#3156A5";
// //   const secondary = theme?.secondaryColor || "#EAF0FA";
// //   const accent = theme?.accentColor || "#E6A23C";

// //   const getImageUrl = (image) => {
// //     if (!image) return "";
// //     if (typeof image === "string") return image;
// //     return image.url || image.preview || "";
// //   };

// //   const logoUrl = getImageUrl(branding.logo);
// //   const founderPhoto = getImageUrl(branding.founderPhoto);

// //   const serviceName = (service) =>
// //     typeof service === "string"
// //       ? service
// //       : service?.name || service?.title || "Our Service";

// //   const serviceDescription = (service) =>
// //     typeof service === "string"
// //       ? "Professional solutions delivered with care and attention."
// //       : service?.description || "Professional solutions delivered with care and attention.";

// //   const serviceList = services.length
// //     ? services.slice(0, 6)
// //     : [
// //         { name: "Professional Services", description: "Reliable solutions designed around your needs." },
// //         { name: "Expert Consultation", description: "Guidance and support from our experienced team." },
// //         { name: "Customer Support", description: "We are here to help you every step of the way." }
// //       ];

// //   const statistics = [
// //     { label: "Projects Completed", value: stats.totalProjects },
// //     { label: "Happy Clients", value: stats.totalClients },
// //     { label: "Years of Experience", value: stats.yearsOfExperience }
// //   ];

// //   const sectionStyle = {
// //     maxWidth: "1150px",
// //     margin: "auto",
// //     padding: "75px 24px"
// //   };

// //   return (
// //     <div
// //       style={{
// //         background: "#ffffff",
// //         color: theme?.textColor || "#243047",
// //         fontFamily: theme?.fontFamily || "Arial, sans-serif",
// //         minHeight: "100vh",
// //         overflow: "hidden"
// //       }}
// //     >
// //       {/* Navigation */}
// //       <nav
// //         className="navbar navbar-expand-lg bg-white px-lg-5 py-3 sticky-top"
// //         style={{ borderBottom: "1px solid #edf0f5" }}
// //       >
// //         <div className="container-fluid">
// //           <a
// //             className="navbar-brand fw-bold d-flex align-items-center gap-2"
// //             href="#standard-home"
// //             style={{ color: primary, fontSize: "22px" }}
// //           >
// //             {logoUrl && (
// //               <img
// //                 src={logoUrl}
// //                 alt="Business logo"
// //                 style={{ width: 43, height: 43, objectFit: "contain" }}
// //               />
// //             )}
// //             {companyName}
// //           </a>

// //           <button
// //             className="navbar-toggler"
// //             type="button"
// //             data-bs-toggle="collapse"
// //             data-bs-target="#standardNavbar"
// //             aria-controls="standardNavbar"
// //             aria-expanded="false"
// //             aria-label="Toggle navigation"
// //           >
// //             <span className="navbar-toggler-icon" />
// //           </button>

// //           <div className="collapse navbar-collapse" id="standardNavbar">
// //             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
// //               {["Home", "About", "Services", "Founder", "Contact"].map((item) => (
// //                 <a
// //                   key={item}
// //                   href={`#standard-${item.toLowerCase()}`}
// //                   className="nav-link fw-semibold"
// //                   style={{ color: "#475569", fontSize: "14px" }}
// //                 >
// //                   {item}
// //                 </a>
// //               ))}

// //               <a
// //                 href="#standard-contact"
// //                 className="btn rounded-pill px-4 py-2 text-white ms-lg-2"
// //                 style={{ background: primary }}
// //               >
// //                 Let's Talk
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Hero */}
// //       <section
// //         id="standard-home"
// //         style={{
// //           background: theme?.heroGradient || `linear-gradient(120deg, ${primary}, #172554)`,
// //           color: "#ffffff"
// //         }}
// //       >
// //         <div className="container" style={{ maxWidth: "1200px" }}>
// //           <div className="row align-items-center g-5 py-5 px-3" style={{ minHeight: "500px" }}>
// //             <div className="col-lg-7 py-4">
// //               <span
// //                 className="badge rounded-pill px-3 py-2 mb-4"
// //                 style={{
// //                   background: "rgba(255,255,255,0.18)",
// //                   color: "#ffffff",
// //                   letterSpacing: "1px"
// //                 }}
// //               >
// //                 WELCOME TO OUR BUSINESS
// //               </span>

// //               <h1
// //                 className="fw-bold mb-4"
// //                 style={{
// //                   fontSize: "clamp(38px, 5vw, 60px)",
// //                   lineHeight: "1.15"
// //                 }}
// //               >
// //                 {companyName}
// //               </h1>

// //               <h4 className="fw-semibold mb-3">
// //                 {company.tagline || theme?.heroDescription || "Building better experiences together."}
// //               </h4>

// //               <p
// //                 className="mb-4"
// //                 style={{
// //                   maxWidth: "590px",
// //                   color: "rgba(255,255,255,0.85)",
// //                   lineHeight: "1.9",
// //                   fontSize: "16px"
// //                 }}
// //               >
// //                 {company.aboutCompany ||
// //                   "We combine experience, innovation, and dedication to deliver quality solutions for our customers."}
// //               </p>

// //               <div className="d-flex flex-wrap gap-3">
// //                 <a
// //                   href="#standard-services"
// //                   className="btn btn-light rounded-pill px-4 py-3 fw-bold"
// //                   style={{ color: primary }}
// //                 >
// //                   Discover Our Services →
// //                 </a>

// //                 <a
// //                   href="#standard-contact"
// //                   className="btn rounded-pill px-4 py-3"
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
// //                 className="p-3"
// //                 style={{
// //                   background: "rgba(255,255,255,0.13)",
// //                   border: "1px solid rgba(255,255,255,0.25)",
// //                   borderRadius: "25px",
// //                   boxShadow: "0 25px 60px rgba(0,0,0,0.16)"
// //                 }}
// //               >
// //                 {founderPhoto ? (
// //                   <img
// //                     src={founderPhoto}
// //                     alt={branding.founderName || "Our team"}
// //                     className="w-100"
// //                     style={{
// //                       height: "310px",
// //                       objectFit: "cover",
// //                       borderRadius: "18px"
// //                     }}
// //                   />
// //                 ) : (
// //                   <div
// //                     className="d-flex flex-column align-items-center justify-content-center text-center"
// //                     style={{
// //                       height: "310px",
// //                       borderRadius: "18px",
// //                       background: "rgba(255,255,255,0.12)"
// //                     }}
// //                   >
// //                     <div style={{ fontSize: "75px" }}>✦</div>
// //                     <h4 className="fw-bold mt-3">{companyName}</h4>
// //                     <p className="mb-0">Quality. Trust. Excellence.</p>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Statistics */}
// //       <section style={{ background: "#ffffff", padding: "35px 20px" }}>
// //         <div className="container" style={{ maxWidth: "1100px" }}>
// //           <div className="row g-3 text-center">
// //             {statistics.map((item) => (
// //               <div className="col-4" key={item.label}>
// //                 <div className="p-3">
// //                   <h2
// //                     className="fw-bold mb-2"
// //                     style={{
// //                       color: primary,
// //                       fontSize: "clamp(23px, 4vw, 36px)"
// //                     }}
// //                   >
// //                     {Number(item.value) || 0}+
// //                   </h2>
// //                   <p
// //                     className="mb-0 text-secondary"
// //                     style={{ fontSize: "13px" }}
// //                   >
// //                     {item.label}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* About */}
// //       <section id="standard-about" style={{ background: secondary }}>
// //         <div style={sectionStyle}>
// //           <div className="row align-items-center g-5">
// //             <div className="col-lg-5">
// //               <span
// //                 className="fw-bold text-uppercase"
// //                 style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //               >
// //                 About Us
// //               </span>

// //               <h2
// //                 className="fw-bold mt-3"
// //                 style={{ color: primary, fontSize: "38px" }}
// //               >
// //                 A Business Built on Trust and Quality
// //               </h2>

// //               <div
// //                 className="mt-4"
// //                 style={{
// //                   height: "4px",
// //                   width: "65px",
// //                   background: accent,
// //                   borderRadius: "5px"
// //                 }}
// //               />
// //             </div>

// //             <div className="col-lg-7">
// //               <p
// //                 className="mb-0"
// //                 style={{
// //                   color: "#536174",
// //                   lineHeight: "2",
// //                   fontSize: "16px"
// //                 }}
// //               >
// //                 {company.aboutCompany ||
// //                   `${companyName} is committed to providing excellent services, building strong relationships, and creating value for every customer.`}
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services */}
// //       <section id="standard-services">
// //         <div style={sectionStyle}>
// //           <div className="text-center mb-5">
// //             <span
// //               className="fw-bold text-uppercase"
// //               style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //             >
// //               What We Do
// //             </span>

// //             <h2
// //               className="fw-bold mt-2"
// //               style={{ color: primary, fontSize: "38px" }}
// //             >
// //               Our Services
// //             </h2>

// //             <p className="text-secondary mt-3">
// //               Explore the solutions we offer to help you succeed.
// //             </p>
// //           </div>

// //           <div className="row g-4">
// //             {serviceList.map((service, index) => (
// //               <div className="col-md-6 col-lg-4" key={service?.id || index}>
// //                 <div
// //                   className="h-100 p-4"
// //                   style={{
// //                     border: "1px solid #e9edf3",
// //                     borderRadius: "18px",
// //                     boxShadow: "0 10px 30px rgba(20,40,80,0.05)",
// //                     transition: "transform 0.2s ease"
// //                   }}
// //                 >
// //                   <div
// //                     className="d-flex align-items-center justify-content-center rounded-3 mb-4"
// //                     style={{
// //                       width: "58px",
// //                       height: "58px",
// //                       color: "#ffffff",
// //                       background: primary,
// //                       fontSize: "23px",
// //                       fontWeight: "bold"
// //                     }}
// //                   >
// //                     0{index + 1}
// //                   </div>

// //                   <h5 className="fw-bold mb-3">{serviceName(service)}</h5>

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

// //       {/* Founder */}
// //       <section
// //         id="standard-founder"
// //         style={{ background: secondary }}
// //       >
// //         <div style={sectionStyle}>
// //           <div className="text-center mb-5">
// //             <span
// //               className="fw-bold text-uppercase"
// //               style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //             >
// //               The People Behind Our Work
// //             </span>

// //             <h2 className="fw-bold mt-2" style={{ color: primary, fontSize: "36px" }}>
// //               Meet Our Founder
// //             </h2>
// //           </div>

// //           <div className="row align-items-center justify-content-center g-4">
// //             <div className="col-md-4 text-center">
// //               {founderPhoto ? (
// //                 <img
// //                   src={founderPhoto}
// //                   alt={branding.founderName || "Founder"}
// //                   className="img-fluid shadow"
// //                   style={{
// //                     width: "220px",
// //                     height: "220px",
// //                     objectFit: "cover",
// //                     borderRadius: "25px"
// //                   }}
// //                 />
// //               ) : (
// //                 <div
// //                   className="mx-auto d-flex align-items-center justify-content-center"
// //                   style={{
// //                     width: "220px",
// //                     height: "220px",
// //                     borderRadius: "25px",
// //                     background: "#ffffff",
// //                     fontSize: "75px"
// //                   }}
// //                 >
// //                   👤
// //                 </div>
// //               )}
// //             </div>

// //             <div className="col-md-6">
// //               <h3 className="fw-bold" style={{ color: primary }}>
// //                 {branding.founderName || "Our Founder"}
// //               </h3>

// //               <p
// //                 className="text-secondary mt-3"
// //                 style={{ lineHeight: "1.9" }}
// //               >
// //                 {branding.founderBio ||
// //                   `${companyName} is guided by a commitment to quality, innovation, and customer satisfaction.`}
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Contact */}
// //       <section id="standard-contact">
// //         <div style={sectionStyle}>
// //           <div
// //             className="p-4 p-lg-5"
// //             style={{
// //               background: "#172554",
// //               color: "#ffffff",
// //               borderRadius: "25px"
// //             }}
// //           >
// //             <div className="row g-4 align-items-center">
// //               <div className="col-lg-5">
// //                 <span
// //                   className="fw-bold text-uppercase"
// //                   style={{ color: accent, letterSpacing: "2px", fontSize: "12px" }}
// //                 >
// //                   Get in Touch
// //                 </span>

// //                 <h2 className="fw-bold mt-3" style={{ fontSize: "36px" }}>
// //                   Let's Start a Conversation
// //                 </h2>

// //                 <p style={{ color: "#cbd5e1", lineHeight: "1.8" }}>
// //                   Have a question? We would love to hear from you.
// //                 </p>
// //               </div>

// //               <div className="col-lg-7">
// //                 {[
// //                   { label: "Phone", value: contact.phone, icon: "☎" },
// //                   { label: "Email", value: contact.email, icon: "✉" },
// //                   { label: "Address", value: contact.address, icon: "⌖" }
// //                 ].filter((item) => item.value).map((item) => (
// //                   <div
// //                     key={item.label}
// //                     className="d-flex align-items-center gap-3 p-3 mb-3"
// //                     style={{
// //                       background: "rgba(255,255,255,0.09)",
// //                       borderRadius: "12px"
// //                     }}
// //                   >
// //                     <span style={{ fontSize: "22px", color: accent }}>
// //                       {item.icon}
// //                     </span>

// //                     <div>
// //                       <div className="small" style={{ color: "#cbd5e1" }}>
// //                         {item.label}
// //                       </div>
// //                       <div className="fw-semibold">{item.value}</div>
// //                     </div>
// //                   </div>
// //                 ))}

// //                 {contact.website && (
// //                   <a
// //                     href={
// //                       contact.website.startsWith("http")
// //                         ? contact.website
// //                         : `https://${contact.website}`
// //                     }
// //                     target="_blank"
// //                     rel="noreferrer"
// //                     className="btn btn-light rounded-pill px-4 mt-2"
// //                   >
// //                     Visit Website →
// //                   </a>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer
// //         className="text-center py-4 px-3"
// //         style={{ background: "#0f172a", color: "#ffffff" }}
// //       >
// //         <h5 className="fw-bold">{companyName}</h5>
// //         <p className="mb-3" style={{ color: "#cbd5e1" }}>
// //           {company.tagline || "Professional solutions you can trust."}
// //         </p>
// //         <div
// //           style={{
// //             borderTop: "1px solid #334155",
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

// // export default StandardTemplate;

// function StandardTemplate({ business, theme, design }) {
//   const company = business?.companyInfo || {};
//   const branding = business?.brandingFounder || {};
//   const services = business?.servicesPortfolio?.services || [];
//   const contact = business?.contactDetails || {};

//   const primary = design?.primary || "#2563EB";
//   const navy = design?.secondary || "#0F172A";
//   const cyan = design?.accent || "#38BDF8";
//   const background = design?.background || "#F1F5F9";
//   const surface = design?.surface || "#FFFFFF";
//   const text = design?.text || "#172554";
//   const muted = design?.muted || "#64748B";
//   const font = design?.font || "Inter, Arial, sans-serif";

//   const companyName = company.companyName || "Your Business";
//   const tagline =
//     company.tagline ||
//     theme?.heroDescription ||
//     "Smart solutions for a better tomorrow.";

//   const logo = branding.logo;
//   const logoUrl =
//     typeof logo === "string" ? logo : logo?.url || logo?.preview || "";

//   const displayServices = services.length
//     ? services.slice(0, 6)
//     : [
//         { title: "Innovative Solutions", description: "Modern solutions designed around your needs." },
//         { title: "Expert Team", description: "Experienced professionals ready to support you." },
//         { title: "Reliable Service", description: "Consistent quality and dependable support." }
//       ];

//   const serviceName = (service) =>
//     typeof service === "string"
//       ? service
//       : service?.name || service?.title || "Our Service";

//   const serviceDescription = (service) =>
//     typeof service === "string"
//       ? "We provide quality solutions tailored to your requirements."
//       : service?.description ||
//         "We provide quality solutions tailored to your requirements.";

//   const section = {
//     maxWidth: "1180px",
//     margin: "auto",
//     padding: "85px 24px"
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background,
//         color: text,
//         fontFamily: font,
//         overflow: "hidden"
//       }}
//     >
//       {/* NAVIGATION */}
//       <nav
//         className="navbar navbar-expand-lg"
//         style={{
//           background: navy,
//           padding: "18px 5%",
//           boxShadow: "0 5px 25px rgba(0,0,0,0.12)"
//         }}
//       >
//         <div className="container-fluid">
//           <a
//             href="#standard-home"
//             className="navbar-brand d-flex align-items-center gap-2 fw-bold"
//             style={{ color: "#FFFFFF", fontSize: "22px" }}
//           >
//             {logoUrl && (
//               <img
//                 src={logoUrl}
//                 alt="Business logo"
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
//             className="navbar-toggler bg-light"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#standardNavbar"
//             aria-controls="standardNavbar"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon" />
//           </button>

//           <div className="collapse navbar-collapse" id="standardNavbar">
//             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
//               {[
//                 ["Home", "#standard-home"],
//                 ["About", "#standard-about"],
//                 ["Services", "#standard-services"],
//                 ["Contact", "#standard-contact"]
//               ].map(([label, href]) => (
//                 <a
//                   key={label}
//                   href={href}
//                   className="nav-link"
//                   style={{ color: "#E2E8F0", fontWeight: 500 }}
//                 >
//                   {label}
//                 </a>
//               ))}

//               <a
//                 href="#standard-contact"
//                 className="btn px-4 py-2 fw-bold ms-lg-2"
//                 style={{
//                   background: primary,
//                   color: "#FFFFFF",
//                   borderRadius: "30px",
//                   border: "none"
//                 }}
//               >
//                 Get Started
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section
//         id="standard-home"
//         style={{
//           background: `linear-gradient(120deg, ${navy} 0%, #172554 60%, ${primary} 100%)`,
//           color: "#FFFFFF",
//           position: "relative"
//         }}
//       >
//         <div style={section}>
//           <div className="row align-items-center g-5">
//             <div className="col-lg-7">
//               <span
//                 className="badge rounded-pill px-3 py-2 mb-4"
//                 style={{
//                   background: "rgba(56,189,248,0.15)",
//                   color: cyan,
//                   border: "1px solid rgba(56,189,248,0.4)"
//                 }}
//               >
//                 {theme?.name || "WELCOME"}
//               </span>

//               <h1
//                 className="fw-bold mb-4"
//                 style={{
//                   fontSize: "clamp(38px, 5vw, 62px)",
//                   lineHeight: 1.15
//                 }}
//               >
//                 {companyName}
//                 <span style={{ color: cyan }}>.</span>
//               </h1>

//               <p
//                 style={{
//                   color: "#CBD5E1",
//                   fontSize: "18px",
//                   lineHeight: 1.9,
//                   maxWidth: "620px"
//                 }}
//               >
//                 {tagline}
//               </p>

//               <p
//                 style={{
//                   color: "#CBD5E1",
//                   lineHeight: 1.8,
//                   maxWidth: "600px"
//                 }}
//               >
//                 {company.aboutCompany ||
//                   "We bring together innovation, expertise and reliable service to create meaningful results for our customers."}
//               </p>

//               <div className="d-flex flex-wrap gap-3 mt-4">
//                 <a
//                   href="#standard-services"
//                   className="btn btn-lg px-4 fw-bold"
//                   style={{
//                     background: primary,
//                     color: "#FFFFFF",
//                     borderRadius: "30px",
//                     border: "none"
//                   }}
//                 >
//                   Explore Services →
//                 </a>

//                 <a
//                   href="#standard-contact"
//                   className="btn btn-lg px-4"
//                   style={{
//                     color: "#FFFFFF",
//                     border: "1px solid #94A3B8",
//                     borderRadius: "30px"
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
//                   background: "rgba(255,255,255,0.09)",
//                   border: "1px solid rgba(255,255,255,0.2)",
//                   borderRadius: "28px",
//                   backdropFilter: "blur(10px)",
//                   boxShadow: "0 25px 60px rgba(0,0,0,0.2)"
//                 }}
//               >
//                 <div
//                   className="mx-auto mb-4 d-flex align-items-center justify-content-center"
//                   style={{
//                     width: "105px",
//                     height: "105px",
//                     borderRadius: "28px",
//                     background: "#FFFFFF",
//                     color: primary,
//                     fontSize: "48px"
//                   }}
//                 >
//                   {theme?.icon || "✦"}
//                 </div>

//                 <h3 className="fw-bold mb-3">
//                   Built Around Your Needs
//                 </h3>

//                 <p
//                   className="mb-0"
//                   style={{ color: "#CBD5E1", lineHeight: 1.8 }}
//                 >
//                   Discover a smarter way to experience quality, innovation
//                   and professional service.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ABOUT */}
//       <section id="standard-about" style={{ background: surface }}>
//         <div style={section}>
//           <div className="row align-items-center g-5">
//             <div className="col-lg-5">
//               <span
//                 className="fw-bold text-uppercase"
//                 style={{
//                   color: primary,
//                   letterSpacing: "3px",
//                   fontSize: "12px"
//                 }}
//               >
//                 Discover Our Story
//               </span>

//               <h2
//                 className="fw-bold mt-3"
//                 style={{ fontSize: "40px", color: navy }}
//               >
//                 About Our Business
//               </h2>

//               <div
//                 style={{
//                   width: "75px",
//                   height: "5px",
//                   background: `linear-gradient(90deg, ${primary}, ${cyan})`,
//                   borderRadius: "10px",
//                   marginTop: "20px"
//                 }}
//               />
//             </div>

//             <div className="col-lg-7">
//               <p
//                 style={{
//                   color: muted,
//                   fontSize: "16px",
//                   lineHeight: 2,
//                   margin: 0
//                 }}
//               >
//                 {company.aboutCompany ||
//                   `${companyName} is committed to delivering excellent services, building strong relationships and creating value for every customer.`}
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SERVICES */}
//       <section id="standard-services">
//         <div style={section}>
//           <div className="text-center mb-5">
//             <span
//               className="fw-bold text-uppercase"
//               style={{
//                 color: primary,
//                 letterSpacing: "3px",
//                 fontSize: "12px"
//               }}
//             >
//               What We Do
//             </span>

//             <h2
//               className="fw-bold mt-3"
//               style={{ color: navy, fontSize: "40px" }}
//             >
//               Our Services
//             </h2>

//             <p style={{ color: muted }}>
//               Explore the solutions we offer.
//             </p>
//           </div>

//           <div className="row g-4">
//             {displayServices.map((service, index) => (
//               <div className="col-md-6 col-lg-4" key={service?.id || index}>
//                 <div
//                   className="h-100 p-4"
//                   style={{
//                     background: surface,
//                     borderRadius: "20px",
//                     border: "1px solid #E2E8F0",
//                     boxShadow: "0 12px 35px rgba(15,23,42,0.06)"
//                   }}
//                 >
//                   <div
//                     className="d-flex align-items-center justify-content-center mb-4"
//                     style={{
//                       width: "58px",
//                       height: "58px",
//                       borderRadius: "18px",
//                       background: "#DBEAFE",
//                       color: primary,
//                       fontSize: "24px",
//                       fontWeight: "bold"
//                     }}
//                   >
//                     {String(index + 1).padStart(2, "0")}
//                   </div>

//                   <h4
//                     className="fw-bold mb-3"
//                     style={{ color: navy }}
//                   >
//                     {serviceName(service)}
//                   </h4>

//                   <p
//                     className="mb-0"
//                     style={{ color: muted, lineHeight: 1.8 }}
//                   >
//                     {serviceDescription(service)}
//                   </p>

//                   <div
//                     style={{
//                       height: "3px",
//                       width: "45px",
//                       background: `linear-gradient(90deg, ${primary}, ${cyan})`,
//                       marginTop: "24px",
//                       borderRadius: "10px"
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section
//         id="standard-contact"
//         style={{ background: navy, color: "#FFFFFF" }}
//       >
//         <div style={section}>
//           <div className="text-center mb-5">
//             <span
//               className="fw-bold text-uppercase"
//               style={{ color: cyan, letterSpacing: "3px", fontSize: "12px" }}
//             >
//               Let's Connect
//             </span>

//             <h2 className="fw-bold mt-3" style={{ fontSize: "40px" }}>
//               Get In Touch
//             </h2>

//             <p style={{ color: "#CBD5E1" }}>
//               We'd love to hear from you.
//             </p>
//           </div>

//           <div className="row g-4">
//             {[
//               ["Phone", contact.phone],
//               ["Email", contact.email],
//               ["Address", contact.address]
//             ].map(([label, value]) => (
//               <div className="col-md-4" key={label}>
//                 <div
//                   className="h-100 p-4 text-center"
//                   style={{
//                     background: "rgba(255,255,255,0.07)",
//                     border: "1px solid rgba(255,255,255,0.12)",
//                     borderRadius: "18px"
//                   }}
//                 >
//                   <h5 style={{ color: cyan }}>{label}</h5>
//                   <p className="mb-0" style={{ color: "#FFFFFF" }}>
//                     {value || "Not provided"}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {contact.website && (
//             <div className="text-center mt-4">
//               <a
//                 href={contact.website}
//                 target="_blank"
//                 rel="noreferrer"
//                 style={{ color: cyan }}
//               >
//                 Visit Our Website
//               </a>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer
//         className="text-center py-4"
//         style={{
//           background: "#080F20",
//           color: "#CBD5E1"
//         }}
//       >
//         <p className="mb-1 fw-bold" style={{ color: "#FFFFFF" }}>
//           {companyName}
//         </p>
//         <small>
//           © {new Date().getFullYear()} {companyName}. All rights reserved.
//         </small>
//       </footer>
//     </div>
//   );
// }

// export default StandardTemplate;

function StandardTemplate({ business, theme, design }) {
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
    primary: "#7047EB",
    secondary: "#21134D",
    accent: "#16D9E8",
    background: "#F7F5FF",
    surface: "#FFFFFF",
    text: "#211A3A",
    muted: "#716B87"
  };

  const imageSrc = (image) =>
    typeof image === "string" ? image : image ? URL.createObjectURL(image) : "";

  const panel = {
    background: c.surface,
    borderRadius: 20,
    padding: 25,
    height: "100%",
    boxShadow: "0 12px 35px rgba(45, 25, 100, 0.08)"
  };

  return (
    <div style={{ background: c.background, color: c.text, fontFamily: "Arial, sans-serif" }}>
      <nav className="navbar navbar-expand-lg px-4 py-3"
        style={{ background: c.secondary }}>
        <a href="#home" className="navbar-brand fw-bold text-white">
          ✦ {company.companyName || "Your Business"}
        </a>
        <div className="ms-auto d-flex flex-wrap gap-3">
          {["about", "services", "portfolio", "reviews", "contact"].map((id) => (
            <a key={id} href={`#${id}`} className="text-white text-decoration-none text-capitalize">
              {id}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="px-4 py-5"
        style={{
          background: "linear-gradient(125deg, #21134D 0%, #5630C8 52%, #168BCB 100%)",
          color: "#fff",
          overflow: "hidden"
        }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="badge rounded-pill px-3 py-2 mb-4"
                style={{ background: c.accent, color: c.secondary }}>
                {company.industry || theme?.name || "INNOVATION • QUALITY • TRUST"}
              </span>
              <h1 className="display-3 fw-bold mb-4">
                {company.companyName || theme?.heroTitle || "Ideas Into Impact"}
              </h1>
              <p className="fs-5 mb-4" style={{ color: "#E5E0FF", maxWidth: 600 }}>
                {company.tagline || theme?.heroDescription || "Discover a smarter, brighter way to move your business forward."}
              </p>
              <a href="#services" className="btn btn-lg rounded-pill px-4 fw-bold"
                style={{ background: c.accent, color: c.secondary }}>
                Discover What We Do →
              </a>
            </div>
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="p-3 rounded-4"
                style={{ background: "rgba(255,255,255,.13)", border: "1px solid rgba(255,255,255,.25)" }}>
                {branding.logo ? (
                  <img src={imageSrc(branding.logo)} alt="Business logo"
                    className="w-100 rounded-3"
                    style={{ height: 260, objectFit: "contain", background: "#fff" }} />
                ) : (
                  <div className="d-flex justify-content-center align-items-center"
                    style={{ height: 260, fontSize: 100 }}>🚀</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <span className="fw-bold text-uppercase small" style={{ color: c.primary }}>
              The story behind us
            </span>
            <h2 className="display-5 fw-bold mt-2">Built Around Your Success.</h2>
          </div>
          <div className="col-lg-7">
            <p className="fs-5" style={{ color: c.muted, lineHeight: 1.9 }}>
              {company.aboutCompany || "We combine creativity, expertise and dedication to deliver meaningful solutions for every customer."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: c.secondary, color: "#fff" }}>
        <div className="container">
          <div className="row g-3 text-center">
            {[
              ["Projects Delivered", stats.totalProjects],
              ["Happy Clients", stats.totalClients],
              ["Years Experience", stats.yearsOfExperience]
            ].map(([label, value], index) => (
              <div className="col-md-4" key={label}>
                <div className="p-4 rounded-4 h-100"
                  style={{ background: index === 1 ? "#7047EB" : "rgba(255,255,255,.08)" }}>
                  <h2 className="display-5 fw-bold" style={{ color: c.accent }}>
                    {value || "—"}{value ? "+" : ""}
                  </h2>
                  <p className="mb-0">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="container py-5">
        <div className="text-center mb-5">
          <span className="fw-bold text-uppercase small" style={{ color: c.primary }}>What we offer</span>
          <h2 className="display-5 fw-bold">Services That Move You Forward</h2>
        </div>
        <div className="row g-4">
          {services.length ? services.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div style={panel}>
                <div className="rounded-3 d-inline-flex p-3 mb-3"
                  style={{ background: index % 2 ? "#E4F9FC" : "#EEE8FF", color: c.primary, fontSize: 25 }}>
                  {["✦", "◈", "✧"][index % 3]}
                </div>
                <h4 className="fw-bold">{item.title || item.name || item}</h4>
                <p className="mb-0" style={{ color: c.muted }}>
                  {item.description || "Thoughtfully designed solutions to help you achieve more."}
                </p>
              </div>
            </div>
          )) : <p className="text-center text-muted">Add services to display them here.</p>}
        </div>
      </section>

      {branding.founderName && (
        <section className="py-5" style={{ background: "#EEE9FF" }}>
          <div className="container">
            <div className="row align-items-center justify-content-center g-4">
              <div className="col-md-4 text-center">
                {branding.founderPhoto ? (
                  <img src={imageSrc(branding.founderPhoto)} alt="Founder"
                    className="rounded-4 shadow"
                    style={{ width: 220, height: 240, objectFit: "cover" }} />
                ) : <div style={{ fontSize: 90 }}>👤</div>}
              </div>
              <div className="col-md-6">
                <span className="fw-bold small text-uppercase" style={{ color: c.primary }}>Leadership</span>
                <h2 className="fw-bold">{branding.founderName}</h2>
                <p style={{ color: c.muted }}>{branding.founderBio}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="container py-5">
          <h2 className="display-6 fw-bold text-center mb-4">Inside Our World</h2>
          <div className="row g-3">
            {gallery.map((item, index) => (
              <div className="col-md-4" key={index}>
                <img src={imageSrc(item)} alt={`Gallery ${index + 1}`}
                  className="w-100 rounded-4"
                  style={{ height: 230, objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {portfolio.length > 0 && (
        <section id="portfolio" className="py-5" style={{ background: "#EEE9FF" }}>
          <div className="container">
            <h2 className="display-6 fw-bold text-center mb-4">Featured Work</h2>
            <div className="row g-3">
              {portfolio.map((item, index) => (
                <div className="col-md-4" key={index}>
                  <div style={panel}>
                    <span style={{ color: c.primary, fontWeight: 700 }}>PROJECT 0{index + 1}</span>
                    <h4 className="mt-2">{item.title || item.projectName || `Project ${index + 1}`}</h4>
                    <p style={{ color: c.muted }}>{item.description || "A result delivered through teamwork and expertise."}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="container py-5">
          <h2 className="display-6 fw-bold text-center mb-4">People Love Working With Us</h2>
          <div className="row g-3">
            {reviews.map((review, index) => (
              <div className="col-md-4" key={index}>
                <div style={panel}>
                  <div style={{ color: "#F0A72E", fontSize: 22 }}>★★★★★</div>
                  <p className="mt-3">“{review.comment || review.review || "Excellent service and experience."}”</p>
                  <strong>{review.customerName || review.name || "Customer"}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="contact" className="py-5"
        style={{ background: "linear-gradient(120deg, #21134D, #5630C8)", color: "#fff" }}>
        <div className="container text-center py-3">
          <h2 className="display-5 fw-bold">Let's Create Something Great</h2>
          <p className="mb-2">Phone: {contact.phone || "Not provided"}</p>
          <p className="mb-2">Email: {contact.email || "Not provided"}</p>
          <p className="mb-2">Address: {contact.address || "Not provided"}</p>
          {contact.website && <p>Website: {contact.website}</p>}
          {contact.googleMapLink && (
            <a href={contact.googleMapLink} target="_blank" rel="noreferrer"
              className="btn rounded-pill px-4 mt-3"
              style={{ background: c.accent, color: c.secondary }}>
              Find Us
            </a>
          )}
        </div>
      </section>

      <footer className="text-center py-4"
        style={{ background: "#160D35", color: "#fff" }}>
        <h5>{company.companyName || "Your Business"}</h5>
        <p className="mb-0">© {new Date().getFullYear()} • Designed to stand out.</p>
      </footer>
    </div>
  );
}

export default StandardTemplate;