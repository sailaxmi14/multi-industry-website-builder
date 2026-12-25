
// // function ProfessionalTemplate({ business, theme }) {
// //   const company = business?.companyInfo || {};
// //   const branding = business?.brandingFounder || {};
// //   const stats = business?.businessStats || {};
// //   const servicesData = business?.servicesPortfolio || {};
// //   const contact = business?.contactDetails || {};
// //   const reviewsData = business?.reviewsTestimonials || {};

// //   const services = servicesData.services || [];
// //   const portfolio = servicesData.portfolio || [];
// //   const gallery = servicesData.gallery || [];
// //   const reviews = reviewsData.reviews || [];

// //   const companyName = company.companyName || "Your Business";
// //   const primary = theme?.primaryColor || "#173B65";
// //   const secondary = theme?.secondaryColor || "#EDF3F8";
// //   const accent = theme?.accentColor || "#D5A44C";
// //   const background = theme?.backgroundColor || "#FFFFFF";
// //   const textColor = theme?.textColor || "#263445";

// //   const getImageUrl = (image) => {
// //     if (!image) return "";
// //     if (typeof image === "string") return image;
// //     return image.url || image.preview || "";
// //   };

// //   const logoUrl = getImageUrl(branding.logo);
// //   const founderPhotoUrl = getImageUrl(branding.founderPhoto);

// //   const getMapEmbedUrl = (url) => {
// //     if (!url) return "";

// //     try {
// //       const parsedUrl = new URL(url);

// //       if (
// //         parsedUrl.hostname.includes("google.com") &&
// //         parsedUrl.pathname.includes("/maps/embed")
// //       ) {
// //         return url;
// //       }

// //       if (
// //         parsedUrl.hostname === "maps.app.goo.gl" ||
// //         parsedUrl.hostname === "goo.gl"
// //       ) {
// //         return "";
// //       }

// //       const query =
// //         parsedUrl.searchParams.get("q") ||
// //         parsedUrl.searchParams.get("query") ||
// //         url;

// //       return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
// //     } catch {
// //       return `https://maps.google.com/maps?q=${encodeURIComponent(url)}&output=embed`;
// //     }
// //   };

// //   const mapUrl = getMapEmbedUrl(contact.googleMapLink);

// //   const serviceName = (service) =>
// //     typeof service === "string"
// //       ? service
// //       : service?.name || service?.title || "Our Service";

// //   const serviceDescription = (service) =>
// //     typeof service === "string"
// //       ? "We provide reliable and professional solutions for our customers."
// //       : service?.description || "We provide reliable and professional solutions for our customers.";

// //   const projectName = (project) =>
// //     typeof project === "string"
// //       ? project
// //       : project?.name || project?.title || "Our Project";

// //   const projectDescription = (project) =>
// //     typeof project === "string" ? "" : project?.description || "";

// //   const sectionStyle = {
// //     maxWidth: "1180px",
// //     margin: "auto",
// //     padding: "85px 24px"
// //   };

// //   const headingStyle = {
// //     color: primary,
// //     fontSize: "clamp(30px, 4vw, 42px)",
// //     fontWeight: 800,
// //     letterSpacing: "-1px"
// //   };

// //   const labelStyle = {
// //     color: accent,
// //     fontSize: "12px",
// //     letterSpacing: "2px",
// //     fontWeight: 800,
// //     textTransform: "uppercase"
// //   };

// //   return (
// //     <div
// //       style={{
// //         backgroundColor: background,
// //         color: textColor,
// //         fontFamily: theme?.fontFamily || "Arial, sans-serif",
// //         minHeight: "100vh",
// //         overflow: "hidden"
// //       }}
// //     >
// //       {/* Navigation */}
// //       <nav
// //         className="navbar navbar-expand-lg navbar-light bg-white sticky-top px-lg-5 py-3"
// //         style={{
// //           borderBottom: "1px solid #e9edf2",
// //           boxShadow: "0 3px 15px rgba(0,0,0,0.035)"
// //         }}
// //       >
// //         <div className="container-fluid">
// //           <a
// //             className="navbar-brand fw-bold d-flex align-items-center gap-2"
// //             href="#professional-home"
// //             style={{ color: primary, fontSize: "21px" }}
// //           >
// //             {logoUrl && (
// //               <img
// //                 src={logoUrl}
// //                 alt="Business logo"
// //                 style={{
// //                   width: 43,
// //                   height: 43,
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
// //             data-bs-target="#professionalNavbar"
// //             aria-controls="professionalNavbar"
// //             aria-expanded="false"
// //             aria-label="Toggle navigation"
// //           >
// //             <span className="navbar-toggler-icon" />
// //           </button>

// //           <div className="collapse navbar-collapse" id="professionalNavbar">
// //             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
// //               {[
// //                 ["Home", "#professional-home"],
// //                 ["About", "#professional-about"],
// //                 ["Services", "#professional-services"],
// //                 ["Portfolio", "#professional-portfolio"],
// //                 ["Reviews", "#professional-reviews"],
// //                 ["Contact", "#professional-contact"]
// //               ].map(([label, link]) => (
// //                 <a
// //                   className="nav-link fw-semibold"
// //                   href={link}
// //                   key={label}
// //                   style={{ color: "#475569", fontSize: "14px" }}
// //                 >
// //                   {label}
// //                 </a>
// //               ))}

// //               <a
// //                 href="#professional-contact"
// //                 className="btn rounded-pill px-4 py-2 text-white ms-lg-2"
// //                 style={{ backgroundColor: primary }}
// //               >
// //                 Let's Talk →
// //               </a>
// //             </div>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Hero */}
// //       <section
// //         id="professional-home"
// //         style={{
// //           background: theme?.heroGradient ||
// //             `linear-gradient(120deg, ${primary}, #10253e)`,
// //           color: "#ffffff",
// //           position: "relative",
// //           overflow: "hidden"
// //         }}
// //       >
// //         <div
// //           className="container"
// //           style={{
// //             maxWidth: "1250px",
// //             padding: "95px 24px",
// //             minHeight: "540px"
// //           }}
// //         >
// //           <div className="row align-items-center g-5">
// //             <div className="col-lg-7">
// //               <div
// //                 className="d-inline-block rounded-pill px-3 py-2 mb-4"
// //                 style={{
// //                   background: "rgba(255,255,255,0.13)",
// //                   border: "1px solid rgba(255,255,255,0.2)",
// //                   fontSize: "12px",
// //                   letterSpacing: "2px",
// //                   fontWeight: 700
// //                 }}
// //               >
// //                 PROFESSIONAL BUSINESS SOLUTIONS
// //               </div>

// //               <h1
// //                 className="fw-bold mb-4"
// //                 style={{
// //                   fontSize: "clamp(40px, 5.5vw, 66px)",
// //                   lineHeight: 1.12,
// //                   letterSpacing: "-2px"
// //                 }}
// //               >
// //                 {companyName}
// //               </h1>

// //               <h4
// //                 className="fw-semibold mb-3"
// //                 style={{ color: accent, lineHeight: 1.5 }}
// //               >
// //                 {company.tagline || theme?.heroDescription || "Excellence in every experience."}
// //               </h4>

// //               <p
// //                 className="mb-4"
// //                 style={{
// //                   color: "rgba(255,255,255,0.8)",
// //                   fontSize: "16px",
// //                   lineHeight: 1.9,
// //                   maxWidth: "570px"
// //                 }}
// //               >
// //                 {company.aboutCompany ||
// //                   "We combine expertise, innovation, and dedication to deliver exceptional solutions for every customer."}
// //               </p>

// //               <div className="d-flex flex-wrap gap-3 mt-4">
// //                 <a
// //                   href="#professional-services"
// //                   className="btn rounded-pill px-4 py-3 fw-bold"
// //                   style={{
// //                     background: accent,
// //                     color: "#172b43",
// //                     border: "none"
// //                   }}
// //                 >
// //                   Explore Our Services →
// //                 </a>

// //                 <a
// //                   href="#professional-portfolio"
// //                   className="btn rounded-pill px-4 py-3"
// //                   style={{
// //                     border: "1px solid rgba(255,255,255,0.65)",
// //                     color: "#ffffff"
// //                   }}
// //                 >
// //                   View Our Work
// //                 </a>
// //               </div>
// //             </div>

// //             <div className="col-lg-5">
// //               <div
// //                 className="p-3"
// //                 style={{
// //                   borderRadius: "25px",
// //                   background: "rgba(255,255,255,0.12)",
// //                   border: "1px solid rgba(255,255,255,0.25)",
// //                   boxShadow: "0 25px 60px rgba(0,0,0,0.2)"
// //                 }}
// //               >
// //                 {founderPhotoUrl ? (
// //                   <img
// //                     src={founderPhotoUrl}
// //                     alt={branding.founderName || "Our founder"}
// //                     className="w-100"
// //                     style={{
// //                       height: "340px",
// //                       objectFit: "cover",
// //                       borderRadius: "18px"
// //                     }}
// //                   />
// //                 ) : (
// //                   <div
// //                     className="d-flex flex-column justify-content-center align-items-center text-center"
// //                     style={{
// //                       height: "340px",
// //                       background: "rgba(255,255,255,0.1)",
// //                       borderRadius: "18px"
// //                     }}
// //                   >
// //                     <div style={{ fontSize: "85px", color: accent }}>✦</div>
// //                     <h3 className="fw-bold mt-3">{companyName}</h3>
// //                     <p style={{ color: "#dbe5ef" }}>
// //                       Professionalism. Quality. Trust.
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Statistics */}
// //       <section
// //         style={{
// //           background: "#ffffff",
// //           borderBottom: "1px solid #edf0f3"
// //         }}
// //       >
// //         <div className="container" style={{ maxWidth: "1150px", padding: "35px 24px" }}>
// //           <div className="row text-center g-3">
// //             {[
// //               { label: "Projects Completed", value: stats.totalProjects },
// //               { label: "Happy Clients", value: stats.totalClients },
// //               { label: "Years of Experience", value: stats.yearsOfExperience }
// //             ].map((item) => (
// //               <div className="col-4" key={item.label}>
// //                 <h2
// //                   className="fw-bold mb-2"
// //                   style={{
// //                     color: primary,
// //                     fontSize: "clamp(24px, 4vw, 38px)"
// //                   }}
// //                 >
// //                   {Number(item.value) || 0}+
// //                 </h2>
// //                 <p className="mb-0 text-secondary" style={{ fontSize: "13px" }}>
// //                   {item.label}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>

// //           {stats.achievements && (
// //             <p className="text-center text-secondary mt-4 mb-0">
// //               {stats.achievements}
// //             </p>
// //           )}
// //         </div>
// //       </section>

// //       {/* About */}
// //       <section id="professional-about">
// //         <div style={sectionStyle}>
// //           <div className="row align-items-center g-5">
// //             <div className="col-lg-5">
// //               <span style={labelStyle}>Who We Are</span>
// //               <h2 className="mt-3 mb-4" style={headingStyle}>
// //                 Building Trust Through Quality and Experience
// //               </h2>

// //               <div
// //                 style={{
// //                   width: "65px",
// //                   height: "4px",
// //                   background: accent,
// //                   borderRadius: "5px"
// //                 }}
// //               />
// //             </div>

// //             <div className="col-lg-7">
// //               <p
// //                 className="mb-0"
// //                 style={{
// //                   color: "#64748b",
// //                   fontSize: "16px",
// //                   lineHeight: 2
// //                 }}
// //               >
// //                 {company.aboutCompany ||
// //                   `${companyName} is committed to delivering reliable services and creating lasting relationships through quality, expertise, and customer satisfaction.`}
// //               </p>

// //               <div className="row mt-4 g-3">
// //                 {["Quality Focus", "Expert Team", "Customer First"].map((item) => (
// //                   <div className="col-sm-4" key={item}>
// //                     <div
// //                       className="p-3 h-100"
// //                       style={{
// //                         background: secondary,
// //                         borderRadius: "12px",
// //                         color: primary,
// //                         fontWeight: 700,
// //                         fontSize: "14px"
// //                       }}
// //                     >
// //                       <span style={{ color: accent, marginRight: "8px" }}>✓</span>
// //                       {item}
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Founder */}
// //       {(branding.founderName || branding.founderBio || founderPhotoUrl) && (
// //         <section style={{ background: secondary }}>
// //           <div style={sectionStyle}>
// //             <div className="row align-items-center justify-content-center g-5">
// //               <div className="col-md-4 text-center">
// //                 {founderPhotoUrl ? (
// //                   <img
// //                     src={founderPhotoUrl}
// //                     alt={branding.founderName || "Founder"}
// //                     className="img-fluid shadow"
// //                     style={{
// //                       width: "260px",
// //                       height: "290px",
// //                       objectFit: "cover",
// //                       borderRadius: "22px"
// //                     }}
// //                   />
// //                 ) : (
// //                   <div
// //                     className="mx-auto d-flex align-items-center justify-content-center"
// //                     style={{
// //                       width: "230px",
// //                       height: "230px",
// //                       background: "#ffffff",
// //                       borderRadius: "22px",
// //                       color: primary,
// //                       fontSize: "75px"
// //                     }}
// //                   >
// //                     {branding.founderName?.charAt(0) || "F"}
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="col-md-7">
// //                 <span style={labelStyle}>Leadership</span>
// //                 <h2 className="mt-3 mb-3" style={headingStyle}>
// //                   Meet Our Founder
// //                 </h2>

// //                 <h4 className="fw-bold" style={{ color: primary }}>
// //                   {branding.founderName || "Our Founder"}
// //                 </h4>

// //                 <p
// //                   className="mt-3 mb-0"
// //                   style={{ color: "#64748b", lineHeight: 1.9 }}
// //                 >
// //                   {branding.founderBio ||
// //                     `${companyName} is guided by a commitment to quality, innovation, and customer satisfaction.`}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //       {/* Services */}
// //       <section id="professional-services" style={{ background: "#f8fafc" }}>
// //         <div style={sectionStyle}>
// //           <div className="text-center mb-5">
// //             <span style={labelStyle}>What We Do</span>
// //             <h2 className="mt-3" style={headingStyle}>Our Services</h2>
// //             <p className="text-secondary mt-3">
// //               Thoughtful solutions designed around your needs.
// //             </p>
// //           </div>

// //           <div className="row g-4">
// //             {(services.length ? services : [
// //               { name: "Professional Solutions", description: "Reliable solutions for your business needs." },
// //               { name: "Expert Consultation", description: "Knowledgeable guidance from our experienced team." },
// //               { name: "Customer Support", description: "Dedicated support when you need it." }
// //             ]).map((service, index) => (
// //               <div className="col-md-6 col-lg-4" key={service?.id || index}>
// //                 <div
// //                   className="h-100 p-4"
// //                   style={{
// //                     background: "#ffffff",
// //                     border: "1px solid #e8edf2",
// //                     borderRadius: "18px",
// //                     boxShadow: "0 10px 30px rgba(20,40,70,0.045)"
// //                   }}
// //                 >
// //                   <div
// //                     className="d-flex align-items-center justify-content-center mb-4"
// //                     style={{
// //                       width: "55px",
// //                       height: "55px",
// //                       borderRadius: "15px",
// //                       background: secondary,
// //                       color: primary,
// //                       fontSize: "23px",
// //                       fontWeight: 800
// //                     }}
// //                   >
// //                     {String(index + 1).padStart(2, "0")}
// //                   </div>

// //                   <h5 className="fw-bold mb-3">{serviceName(service)}</h5>
// //                   <p className="mb-0" style={{ color: "#64748b", lineHeight: 1.8 }}>
// //                     {serviceDescription(service)}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Portfolio */}
// //       <section id="professional-portfolio">
// //         <div style={sectionStyle}>
// //           <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
// //             <div>
// //               <span style={labelStyle}>Selected Work</span>
// //               <h2 className="mt-3 mb-0" style={headingStyle}>
// //                 Our Portfolio
// //               </h2>
// //             </div>
// //             <p className="text-secondary mb-1">
// //               A closer look at what we do.
// //             </p>
// //           </div>

// //           <div className="row g-4">
// //             {portfolio.length ? (
// //               portfolio.map((project, index) => (
// //                 <div className="col-md-6 col-lg-4" key={project?.id || index}>
// //                   <div
// //                     className="h-100 p-4"
// //                     style={{
// //                       background: secondary,
// //                       borderRadius: "18px",
// //                       borderBottom: `4px solid ${accent}`
// //                     }}
// //                   >
// //                     <span style={{ color: accent, fontWeight: 800 }}>
// //                       PROJECT 0{index + 1}
// //                     </span>
// //                     <h5 className="fw-bold mt-3" style={{ color: primary }}>
// //                       {projectName(project)}
// //                     </h5>
// //                     <p className="mb-0 text-secondary" style={{ lineHeight: 1.8 }}>
// //                       {projectDescription(project)}
// //                     </p>
// //                   </div>
// //                 </div>
// //               ))
// //             ) : (
// //               <div className="col-12">
// //                 <div
// //                   className="text-center p-5"
// //                   style={{ background: secondary, borderRadius: "18px" }}
// //                 >
// //                   <h5 className="fw-bold" style={{ color: primary }}>
// //                     Our Work
// //                   </h5>
// //                   <p className="text-secondary mb-0">
// //                     Portfolio projects will appear here when added.
// //                   </p>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Gallery */}
// //       {gallery.some((image) => getImageUrl(image)) && (
// //         <section style={{ background: secondary }}>
// //           <div style={sectionStyle}>
// //             <div className="text-center mb-5">
// //               <span style={labelStyle}>Our Moments</span>
// //               <h2 className="mt-3" style={headingStyle}>Image Gallery</h2>
// //             </div>

// //             <div className="row g-3">
// //               {gallery.map((image, index) => {
// //                 const imageUrl = getImageUrl(image);
// //                 if (!imageUrl) return null;

// //                 return (
// //                   <div className="col-md-4 col-sm-6" key={image?.id || index}>
// //                     <img
// //                       src={imageUrl}
// //                       alt={`Gallery ${index + 1}`}
// //                       className="w-100"
// //                       style={{
// //                         height: "250px",
// //                         objectFit: "cover",
// //                         borderRadius: "16px"
// //                       }}
// //                     />
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </section>
// //       )}

// //       {/* Reviews */}
// //       <section id="professional-reviews">
// //         <div style={sectionStyle}>
// //           <div className="text-center mb-5">
// //             <span style={labelStyle}>Testimonials</span>
// //             <h2 className="mt-3" style={headingStyle}>
// //               What Our Customers Say
// //             </h2>
// //           </div>

// //           <div className="row g-4">
// //             {reviews.length ? (
// //               reviews.map((review, index) => (
// //                 <div className="col-md-4" key={review?.id || index}>
// //                   <div
// //                     className="h-100 p-4"
// //                     style={{
// //                       border: "1px solid #e8edf2",
// //                       borderRadius: "18px",
// //                       boxShadow: "0 10px 30px rgba(20,40,70,0.04)"
// //                     }}
// //                   >
// //                     <div style={{ color: accent, fontSize: "24px", letterSpacing: "3px" }}>
// //                       ★★★★★
// //                     </div>

// //                     <p
// //                       className="mt-3"
// //                       style={{ color: "#64748b", lineHeight: 1.9 }}
// //                     >
// //                       “
// //                       {typeof review === "string"
// //                         ? review
// //                         : review.comment || review.review || review.message || "Great experience."}
// //                       ”
// //                     </p>

// //                     <h6 className="fw-bold mb-0" style={{ color: primary }}>
// //                       {typeof review === "string"
// //                         ? "Customer"
// //                         : review.customerName || review.name || "Customer"}
// //                     </h6>
// //                   </div>
// //                 </div>
// //               ))
// //             ) : (
// //               <div className="col-12 text-center">
// //                 <p className="text-secondary">
// //                   Customer testimonials will appear here when added.
// //                 </p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Contact */}
// //       <section
// //         id="professional-contact"
// //         style={{ background: secondary }}
// //       >
// //         <div style={sectionStyle}>
// //           <div className="row g-5">
// //             <div className="col-lg-5">
// //               <span style={labelStyle}>Contact Us</span>
// //               <h2 className="mt-3 mb-4" style={headingStyle}>
// //                 Let's Discuss Your Requirements
// //               </h2>

// //               <p className="text-secondary mb-4" style={{ lineHeight: 1.9 }}>
// //                 Get in touch with our team. We would be happy to hear from you.
// //               </p>

// //               {[
// //                 { label: "Phone", value: contact.phone, icon: "☎" },
// //                 { label: "Email", value: contact.email, icon: "✉" },
// //                 { label: "Address", value: contact.address, icon: "⌖" }
// //               ].filter((item) => item.value).map((item) => (
// //                 <div className="d-flex gap-3 align-items-center mb-3" key={item.label}>
// //                   <div
// //                     className="d-flex align-items-center justify-content-center"
// //                     style={{
// //                       width: "45px",
// //                       height: "45px",
// //                       borderRadius: "12px",
// //                       background: "#ffffff",
// //                       color: primary,
// //                       fontSize: "20px",
// //                       flexShrink: 0
// //                     }}
// //                   >
// //                     {item.icon}
// //                   </div>

// //                   <div>
// //                     <div className="small text-secondary">{item.label}</div>
// //                     <div className="fw-semibold">{item.value}</div>
// //                   </div>
// //                 </div>
// //               ))}

// //               {contact.website && (
// //                 <a
// //                   href={
// //                     contact.website.startsWith("http")
// //                       ? contact.website
// //                       : `https://${contact.website}`
// //                   }
// //                   target="_blank"
// //                   rel="noreferrer"
// //                   className="btn rounded-pill px-4 mt-3 text-white"
// //                   style={{ background: primary }}
// //                 >
// //                   Visit Our Website →
// //                 </a>
// //               )}

// //               {contact.socialLinks &&
// //                 Object.entries(contact.socialLinks).map(([platform, link]) =>
// //                   link ? (
// //                     <a
// //                       key={platform}
// //                       href={link}
// //                       target="_blank"
// //                       rel="noreferrer"
// //                       className="btn btn-outline-secondary rounded-pill me-2 mt-3"
// //                     >
// //                       {platform}
// //                     </a>
// //                   ) : null
// //                 )}
// //             </div>

// //             <div className="col-lg-7">
// //               <div
// //                 className="p-3"
// //                 style={{
// //                   background: "#ffffff",
// //                   borderRadius: "20px",
// //                   boxShadow: "0 12px 35px rgba(20,40,70,0.06)"
// //                 }}
// //               >
// //                 {mapUrl ? (
// //                   <iframe
// //                     title="Business Location"
// //                     src={mapUrl}
// //                     width="100%"
// //                     height="390"
// //                     style={{ border: 0, borderRadius: "14px" }}
// //                     loading="lazy"
// //                     allowFullScreen
// //                     referrerPolicy="no-referrer-when-downgrade"
// //                   />
// //                 ) : (
// //                   <div
// //                     className="d-flex flex-column align-items-center justify-content-center text-center"
// //                     style={{
// //                       minHeight: "390px",
// //                       background: secondary,
// //                       borderRadius: "14px",
// //                       padding: "30px"
// //                     }}
// //                   >
// //                     <div style={{ fontSize: "45px", color: primary }}>⌖</div>
// //                     <h5 className="fw-bold mt-3">Find Our Location</h5>
// //                     <p className="text-secondary mb-0">
// //                       Add your Google Maps link in the business form to display your location here.
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer
// //         style={{
// //           background: "#10253e",
// //           color: "#ffffff",
// //           padding: "45px 24px 20px"
// //         }}
// //       >
// //         <div className="container text-center">
// //           <h4 className="fw-bold">{companyName}</h4>
// //           <p style={{ color: "#cbd5e1" }}>
// //             {company.tagline || "Committed to quality and excellence."}
// //           </p>

// //           <div
// //             className="d-flex justify-content-center flex-wrap gap-3 my-4"
// //           >
// //             {[
// //               ["Home", "#professional-home"],
// //               ["About", "#professional-about"],
// //               ["Services", "#professional-services"],
// //               ["Portfolio", "#professional-portfolio"],
// //               ["Contact", "#professional-contact"]
// //             ].map(([label, link]) => (
// //               <a
// //                 key={label}
// //                 href={link}
// //                 style={{ color: "#dbe5ef", textDecoration: "none" }}
// //               >
// //                 {label}
// //               </a>
// //             ))}
// //           </div>

// //           <div
// //             style={{
// //               borderTop: "1px solid rgba(255,255,255,0.15)",
// //               paddingTop: "18px",
// //               color: "#94a3b8",
// //               fontSize: "13px"
// //             }}
// //           >
// //             © {new Date().getFullYear()} {companyName}. All rights reserved.
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// // export default ProfessionalTemplate;

// function ProfessionalTemplate({ business, theme, design }) {
//   const company = business?.companyInfo || {};
//   const branding = business?.brandingFounder || {};
//   const stats = business?.businessStats || {};
//   const servicesData = business?.servicesPortfolio || {};
//   const contact = business?.contactDetails || {};
//   const reviewsData = business?.reviewsTestimonials || {};

//   const services = servicesData.services || [];
//   const portfolio = servicesData.portfolio || [];
//   const gallery = servicesData.gallery || [];
//   const reviews = reviewsData.reviews || [];

//   const companyName = company.companyName || "Your Business";

//   const primary = design?.primary || "#762D43";
//   const secondary = design?.secondary || "#29252A";
//   const accent = design?.accent || "#C49A6C";
//   const background = design?.background || "#F7F4F1";
//   const surface = design?.surface || "#FFFFFF";
//   const textColor = design?.text || "#29252A";
//   const muted = design?.muted || "#777078";
//   const font = design?.font || "Georgia, serif";

//   const getImageUrl = (image) => {
//     if (!image) return "";
//     if (typeof image === "string") return image;
//     return image.url || image.preview || "";
//   };

//   const logoUrl = getImageUrl(branding.logo);
//   const founderPhotoUrl = getImageUrl(branding.founderPhoto);

//   const getMapEmbedUrl = (url) => {
//     if (!url) return "";

//     try {
//       const parsedUrl = new URL(url);

//       if (
//         parsedUrl.hostname.includes("google.com") &&
//         parsedUrl.pathname.includes("/maps/embed")
//       ) {
//         return url;
//       }

//       if (
//         parsedUrl.hostname === "maps.app.goo.gl" ||
//         parsedUrl.hostname === "goo.gl"
//       ) {
//         return "";
//       }

//       const query =
//         parsedUrl.searchParams.get("q") ||
//         parsedUrl.searchParams.get("query") ||
//         url;

//       return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
//     } catch {
//       return `https://maps.google.com/maps?q=${encodeURIComponent(url)}&output=embed`;
//     }
//   };

//   const mapUrl = getMapEmbedUrl(contact.googleMapLink);

//   const serviceName = (service) =>
//     typeof service === "string"
//       ? service
//       : service?.name || service?.title || "Our Service";

//   const serviceDescription = (service) =>
//     typeof service === "string"
//       ? "We provide reliable and professional solutions for our customers."
//       : service?.description || "We provide reliable and professional solutions for our customers.";

//   const projectName = (project) =>
//     typeof project === "string"
//       ? project
//       : project?.name || project?.title || "Our Project";

//   const projectDescription = (project) =>
//     typeof project === "string" ? "" : project?.description || "";

//   const sectionStyle = {
//     maxWidth: "1180px",
//     margin: "auto",
//     padding: "85px 24px"
//   };

//   const headingStyle = {
//     color: secondary,
//     fontFamily: font,
//     fontSize: "clamp(32px, 4vw, 46px)",
//     fontWeight: 700,
//     lineHeight: 1.2
//   };

//   const labelStyle = {
//     color: primary,
//     fontSize: "11px",
//     letterSpacing: "3px",
//     fontWeight: 700,
//     textTransform: "uppercase"
//   };

//   const buttonStyle = {
//     background: primary,
//     color: "#FFFFFF",
//     border: `1px solid ${primary}`,
//     borderRadius: "3px",
//     padding: "14px 25px",
//     letterSpacing: "1px",
//     fontSize: "12px",
//     fontWeight: 700,
//     textTransform: "uppercase",
//     textDecoration: "none",
//     display: "inline-block"
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background,
//         color: textColor,
//         fontFamily: font,
//         overflow: "hidden"
//       }}
//     >
//       {/* NAVIGATION */}
//       <nav
//         className="navbar navbar-expand-lg navbar-dark sticky-top"
//         style={{
//           background: secondary,
//           padding: "20px 5%",
//           borderBottom: `3px solid ${accent}`
//         }}
//       >
//         <div className="container-fluid">
//           <a
//             href="#professional-home"
//             className="navbar-brand d-flex align-items-center gap-3"
//             style={{
//               color: "#FFFFFF",
//               fontWeight: 700,
//               fontSize: "21px",
//               letterSpacing: "1px"
//             }}
//           >
//             {logoUrl && (
//               <img
//                 src={logoUrl}
//                 alt="Business logo"
//                 style={{
//                   width: 42,
//                   height: 42,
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
//             data-bs-target="#professionalNavbar"
//             aria-controls="professionalNavbar"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon" />
//           </button>

//           <div className="collapse navbar-collapse" id="professionalNavbar">
//             <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
//               {[
//                 ["Home", "#professional-home"],
//                 ["About", "#professional-about"],
//                 ["Services", "#professional-services"],
//                 ["Portfolio", "#professional-portfolio"],
//                 ["Reviews", "#professional-reviews"],
//                 ["Contact", "#professional-contact"]
//               ].map(([label, link]) => (
//                 <a
//                   key={label}
//                   href={link}
//                   className="nav-link"
//                   style={{
//                     color: "#F7F1E9",
//                     fontSize: "13px",
//                     letterSpacing: "1px"
//                   }}
//                 >
//                   {label}
//                 </a>
//               ))}

//               <a
//                 href="#professional-contact"
//                 className="btn ms-lg-2"
//                 style={{
//                   background: accent,
//                   color: secondary,
//                   borderRadius: "2px",
//                   fontWeight: 700,
//                   padding: "11px 22px",
//                   fontSize: "12px"
//                 }}
//               >
//                 CONTACT US
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <section
//         id="professional-home"
//         style={{
//           background: secondary,
//           color: "#FFFFFF",
//           position: "relative"
//         }}
//       >
//         <div
//           style={{
//             ...sectionStyle,
//             maxWidth: "1250px",
//             paddingTop: "105px",
//             paddingBottom: "105px"
//           }}
//         >
//           <div className="row align-items-center g-5">
//             <div className="col-lg-7">
//               <span style={{ ...labelStyle, color: accent }}>
//                 EXCELLENCE • TRUST • EXPERIENCE
//               </span>

//               <div
//                 style={{
//                   width: "70px",
//                   height: "3px",
//                   background: accent,
//                   margin: "25px 0"
//                 }}
//               />

//               <h1
//                 style={{
//                   fontSize: "clamp(42px, 5.5vw, 70px)",
//                   lineHeight: 1.13,
//                   fontWeight: 700,
//                   marginBottom: "25px",
//                   color: "#FFFFFF"
//                 }}
//               >
//                 {companyName}
//               </h1>

//               <h4
//                 style={{
//                   color: accent,
//                   fontWeight: 400,
//                   lineHeight: 1.6,
//                   marginBottom: "20px"
//                 }}
//               >
//                 {company.tagline || theme?.heroDescription || "Excellence in every experience."}
//               </h4>

//               <p
//                 style={{
//                   color: "#D3CDD0",
//                   fontFamily: "Arial, sans-serif",
//                   fontSize: "15px",
//                   lineHeight: 1.9,
//                   maxWidth: "570px"
//                 }}
//               >
//                 {company.aboutCompany ||
//                   "We combine expertise, innovation and dedication to deliver exceptional solutions for every customer."}
//               </p>

//               <div className="d-flex flex-wrap gap-3 mt-4">
//                 <a
//                   href="#professional-services"
//                   style={buttonStyle}
//                 >
//                   EXPLORE SERVICES →
//                 </a>

//                 <a
//                   href="#professional-portfolio"
//                   style={{
//                     ...buttonStyle,
//                     background: "transparent",
//                     color: "#FFFFFF",
//                     borderColor: accent
//                   }}
//                 >
//                   VIEW PORTFOLIO
//                 </a>
//               </div>
//             </div>

//             <div className="col-lg-5">
//               <div
//                 style={{
//                   padding: "12px",
//                   border: `1px solid ${accent}`,
//                   background: "rgba(255,255,255,0.04)"
//                 }}
//               >
//                 {founderPhotoUrl ? (
//                   <img
//                     src={founderPhotoUrl}
//                     alt={branding.founderName || "Founder"}
//                     style={{
//                       width: "100%",
//                       height: "380px",
//                       objectFit: "cover",
//                       display: "block"
//                     }}
//                   />
//                 ) : (
//                   <div
//                     className="d-flex flex-column justify-content-center align-items-center text-center"
//                     style={{
//                       height: "380px",
//                       background: "#393238",
//                       color: "#FFFFFF"
//                     }}
//                   >
//                     <div style={{ fontSize: "80px", color: accent }}>✦</div>
//                     <h3>{companyName}</h3>
//                     <p style={{ color: "#D3CDD0" }}>
//                       Professional Business Solutions
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* STATISTICS */}
//       <section
//         style={{
//           background: primary,
//           color: "#FFFFFF",
//           borderBottom: `4px solid ${accent}`
//         }}
//       >
//         <div
//           className="container"
//           style={{ maxWidth: "1150px", padding: "38px 24px" }}
//         >
//           <div className="row text-center g-4">
//             {[
//               { label: "PROJECTS COMPLETED", value: stats.totalProjects },
//               { label: "HAPPY CLIENTS", value: stats.totalClients },
//               { label: "YEARS OF EXPERIENCE", value: stats.yearsOfExperience }
//             ].map((item) => (
//               <div className="col-4" key={item.label}>
//                 <h2
//                   style={{
//                     color: "#FFFFFF",
//                     fontSize: "clamp(25px, 4vw, 40px)",
//                     fontWeight: 700
//                   }}
//                 >
//                   {Number(item.value) || 0}+
//                 </h2>
//                 <p
//                   className="mb-0"
//                   style={{
//                     color: "#F0DDE1",
//                     fontFamily: "Arial, sans-serif",
//                     fontSize: "11px",
//                     letterSpacing: "1px"
//                   }}
//                 >
//                   {item.label}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {stats.achievements && (
//             <p className="text-center mt-4 mb-0" style={{ color: "#F0DDE1" }}>
//               {stats.achievements}
//             </p>
//           )}
//         </div>
//       </section>

//       {/* ABOUT */}
//       <section id="professional-about">
//         <div style={sectionStyle}>
//           <div className="row align-items-center g-5">
//             <div className="col-lg-5">
//               <span style={labelStyle}>OUR STORY</span>

//               <h2 style={{ ...headingStyle, marginTop: "20px" }}>
//                 Building a Legacy of Quality and Trust
//               </h2>

//               <div
//                 style={{
//                   width: "75px",
//                   height: "3px",
//                   background: accent,
//                   marginTop: "25px"
//                 }}
//               />
//             </div>

//             <div className="col-lg-7">
//               <p
//                 style={{
//                   color: muted,
//                   fontFamily: "Arial, sans-serif",
//                   fontSize: "16px",
//                   lineHeight: 2
//                 }}
//               >
//                 {company.aboutCompany ||
//                   `${companyName} is committed to delivering reliable services and building lasting relationships through quality, expertise and customer satisfaction.`}
//               </p>

//               <div className="row mt-4 g-3">
//                 {["Quality Focus", "Expert Team", "Customer First"].map((item) => (
//                   <div className="col-sm-4" key={item}>
//                     <div
//                       className="p-3 h-100"
//                       style={{
//                         background: surface,
//                         borderLeft: `3px solid ${accent}`,
//                         color: primary,
//                         fontWeight: 700,
//                         fontFamily: "Arial, sans-serif",
//                         fontSize: "13px"
//                       }}
//                     >
//                       {item}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FOUNDER */}
//       {(branding.founderName || branding.founderBio || founderPhotoUrl) && (
//         <section style={{ background: secondary, color: "#FFFFFF" }}>
//           <div style={sectionStyle}>
//             <div className="row align-items-center justify-content-center g-5">
//               <div className="col-md-4 text-center">
//                 {founderPhotoUrl ? (
//                   <img
//                     src={founderPhotoUrl}
//                     alt={branding.founderName || "Founder"}
//                     style={{
//                       width: "250px",
//                       height: "290px",
//                       objectFit: "cover",
//                       border: `5px solid ${accent}`
//                     }}
//                   />
//                 ) : (
//                   <div
//                     className="mx-auto d-flex justify-content-center align-items-center"
//                     style={{
//                       width: "230px",
//                       height: "230px",
//                       background: "#393238",
//                       color: accent,
//                       fontSize: "75px"
//                     }}
//                   >
//                     {branding.founderName?.charAt(0) || "F"}
//                   </div>
//                 )}
//               </div>

//               <div className="col-md-7">
//                 <span style={{ ...labelStyle, color: accent }}>
//                   LEADERSHIP
//                 </span>

//                 <h2
//                   className="mt-3 mb-4"
//                   style={{ color: "#FFFFFF", fontSize: "42px" }}
//                 >
//                   Meet Our Founder
//                 </h2>

//                 <h4 style={{ color: accent }}>
//                   {branding.founderName || "Our Founder"}
//                 </h4>

//                 <p
//                   style={{
//                     color: "#D3CDD0",
//                     fontFamily: "Arial, sans-serif",
//                     lineHeight: 1.9
//                   }}
//                 >
//                   {branding.founderBio ||
//                     `${companyName} is guided by a commitment to quality, innovation and customer satisfaction.`}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* SERVICES */}
//       <section id="professional-services" style={{ background: "#F0ECE8" }}>
//         <div style={sectionStyle}>
//           <div className="text-center mb-5">
//             <span style={labelStyle}>WHAT WE OFFER</span>

//             <h2 style={{ ...headingStyle, marginTop: "18px" }}>
//               Our Services
//             </h2>

//             <p style={{ color: muted, fontFamily: "Arial, sans-serif" }}>
//               Professional solutions designed around your requirements.
//             </p>
//           </div>

//           <div className="row g-4">
//             {(services.length ? services : [
//               { name: "Professional Solutions", description: "Reliable solutions for your business needs." },
//               { name: "Expert Consultation", description: "Experienced guidance for your requirements." },
//               { name: "Customer Support", description: "Dedicated support when you need it." }
//             ]).map((service, index) => (
//               <div className="col-md-6 col-lg-4" key={service?.id || index}>
//                 <div
//                   className="h-100 p-4"
//                   style={{
//                     background: surface,
//                     borderTop: `4px solid ${primary}`,
//                     boxShadow: "0 8px 25px rgba(41,37,42,0.06)"
//                   }}
//                 >
//                   <span
//                     style={{
//                       color: accent,
//                       fontSize: "14px",
//                       fontWeight: 700,
//                       letterSpacing: "2px"
//                     }}
//                   >
//                     SERVICE 0{index + 1}
//                   </span>

//                   <h4
//                     className="mt-4 mb-3"
//                     style={{ color: secondary, fontWeight: 700 }}
//                   >
//                     {serviceName(service)}
//                   </h4>

//                   <p
//                     className="mb-0"
//                     style={{
//                       color: muted,
//                       fontFamily: "Arial, sans-serif",
//                       lineHeight: 1.8
//                     }}
//                   >
//                     {serviceDescription(service)}
//                   </p>

//                   <div
//                     style={{
//                       width: "45px",
//                       height: "2px",
//                       background: accent,
//                       marginTop: "25px"
//                     }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* PORTFOLIO */}
//       <section id="professional-portfolio">
//         <div style={sectionStyle}>
//           <div className="mb-5">
//             <span style={labelStyle}>SELECTED WORK</span>
//             <h2 style={{ ...headingStyle, marginTop: "18px" }}>
//               Our Portfolio
//             </h2>
//           </div>

//           <div className="row g-4">
//             {portfolio.length ? (
//               portfolio.map((project, index) => (
//                 <div className="col-md-6 col-lg-4" key={project?.id || index}>
//                   <div
//                     className="h-100 p-4"
//                     style={{
//                       background: secondary,
//                       color: "#FFFFFF",
//                       borderBottom: `4px solid ${accent}`
//                     }}
//                   >
//                     <span style={{ color: accent, fontSize: "12px" }}>
//                       PROJECT 0{index + 1}
//                     </span>

//                     <h4 className="mt-3">
//                       {projectName(project)}
//                     </h4>

//                     <p
//                       className="mb-0"
//                       style={{
//                         color: "#D3CDD0",
//                         fontFamily: "Arial, sans-serif",
//                         lineHeight: 1.8
//                       }}
//                     >
//                       {projectDescription(project)}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-12 text-center p-5" style={{ background: surface }}>
//                 <p style={{ color: muted }}>
//                   Portfolio projects will appear here when added.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* GALLERY */}
//       {gallery.some((image) => getImageUrl(image)) && (
//         <section style={{ background: "#F0ECE8" }}>
//           <div style={sectionStyle}>
//             <div className="text-center mb-5">
//               <span style={labelStyle}>OUR GALLERY</span>
//               <h2 style={{ ...headingStyle, marginTop: "18px" }}>
//                 A Glimpse of Our Work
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
//                       alt={`Gallery ${index + 1}`}
//                       className="w-100"
//                       style={{
//                         height: "250px",
//                         objectFit: "cover",
//                         border: `3px solid ${surface}`
//                       }}
//                     />
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* REVIEWS */}
//       <section id="professional-reviews">
//         <div style={sectionStyle}>
//           <div className="text-center mb-5">
//             <span style={labelStyle}>CLIENT TESTIMONIALS</span>

//             <h2 style={{ ...headingStyle, marginTop: "18px" }}>
//               Words of Appreciation
//             </h2>
//           </div>

//           <div className="row g-4">
//             {reviews.length ? (
//               reviews.map((review, index) => (
//                 <div className="col-md-4" key={review?.id || index}>
//                   <div
//                     className="h-100 p-4"
//                     style={{
//                       background: surface,
//                       border: "1px solid #E6DED8",
//                       borderBottom: `3px solid ${accent}`
//                     }}
//                   >
//                     <div style={{ color: accent, fontSize: "24px" }}>
//                       ★★★★★
//                     </div>

//                     <p
//                       className="mt-3"
//                       style={{
//                         color: muted,
//                         fontFamily: "Arial, sans-serif",
//                         lineHeight: 1.9
//                       }}
//                     >
//                       “
//                       {typeof review === "string"
//                         ? review
//                         : review.comment || review.review || review.message || "Great experience."}
//                       ”
//                     </p>

//                     <h6 style={{ color: primary, fontWeight: 700 }}>
//                       {typeof review === "string"
//                         ? "Customer"
//                         : review.customerName || review.name || "Customer"}
//                     </h6>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-12 text-center">
//                 <p style={{ color: muted }}>
//                   Customer testimonials will appear here when added.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section
//         id="professional-contact"
//         style={{
//           background: secondary,
//           color: "#FFFFFF",
//           borderTop: `4px solid ${accent}`
//         }}
//       >
//         <div style={sectionStyle}>
//           <div className="row g-5">
//             <div className="col-lg-5">
//               <span style={{ ...labelStyle, color: accent }}>
//                 GET IN TOUCH
//               </span>

//               <h2
//                 className="mt-3 mb-4"
//                 style={{
//                   color: "#FFFFFF",
//                   fontSize: "clamp(32px, 4vw, 46px)"
//                 }}
//               >
//                 Let's Discuss Your Requirements
//               </h2>

//               <p
//                 style={{
//                   color: "#D3CDD0",
//                   fontFamily: "Arial, sans-serif",
//                   lineHeight: 1.9
//                 }}
//               >
//                 We would be delighted to hear from you. Contact our team for more information.
//               </p>

//               {[
//                 { label: "Phone", value: contact.phone },
//                 { label: "Email", value: contact.email },
//                 { label: "Address", value: contact.address }
//               ].filter((item) => item.value).map((item) => (
//                 <div
//                   className="mb-4"
//                   key={item.label}
//                   style={{ borderLeft: `3px solid ${accent}`, paddingLeft: "17px" }}
//                 >
//                   <small style={{ color: accent, letterSpacing: "2px" }}>
//                     {item.label.toUpperCase()}
//                   </small>

//                   <p className="mb-0 mt-1" style={{ color: "#FFFFFF" }}>
//                     {item.value}
//                   </p>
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
//                   style={{
//                     ...buttonStyle,
//                     background: accent,
//                     color: secondary,
//                     borderColor: accent
//                   }}
//                 >
//                   VISIT OUR WEBSITE →
//                 </a>
//               )}

//               {contact.socialLinks &&
//                 Object.entries(contact.socialLinks).map(([platform, link]) =>
//                   link ? (
//                     <a
//                       key={platform}
//                       href={link}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="btn btn-outline-light btn-sm me-2 mt-3"
//                     >
//                       {platform}
//                     </a>
//                   ) : null
//                 )}
//             </div>

//             <div className="col-lg-7">
//               <div
//                 style={{
//                   background: surface,
//                   padding: "12px",
//                   border: `1px solid ${accent}`
//                 }}
//               >
//                 {mapUrl ? (
//                   <iframe
//                     title="Business Location"
//                     src={mapUrl}
//                     width="100%"
//                     height="390"
//                     style={{ border: 0 }}
//                     loading="lazy"
//                     allowFullScreen
//                     referrerPolicy="no-referrer-when-downgrade"
//                   />
//                 ) : (
//                   <div
//                     className="d-flex flex-column justify-content-center align-items-center text-center"
//                     style={{
//                       height: "390px",
//                       background: "#F0ECE8",
//                       color: secondary,
//                       padding: "25px"
//                     }}
//                   >
//                     <div style={{ fontSize: "55px", color: primary }}>⌖</div>
//                     <h4>Find Our Location</h4>
//                     <p style={{ color: muted }}>
//                       Add your Google Maps link in the business form to display your location here.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer
//         style={{
//           background: "#1D191D",
//           color: "#FFFFFF",
//           padding: "45px 24px 20px",
//           borderTop: `3px solid ${accent}`
//         }}
//       >
//         <div className="container text-center">
//           <h3 style={{ color: "#FFFFFF", fontWeight: 700 }}>
//             {companyName}
//           </h3>

//           <p style={{ color: "#C5B9B9" }}>
//             {company.tagline || "Committed to quality and excellence."}
//           </p>

//           <div className="d-flex justify-content-center flex-wrap gap-4 my-4">
//             {[
//               ["Home", "#professional-home"],
//               ["About", "#professional-about"],
//               ["Services", "#professional-services"],
//               ["Portfolio", "#professional-portfolio"],
//               ["Contact", "#professional-contact"]
//             ].map(([label, link]) => (
//               <a
//                 key={label}
//                 href={link}
//                 style={{
//                   color: "#E6D6C0",
//                   textDecoration: "none",
//                   fontSize: "13px"
//                 }}
//               >
//                 {label}
//               </a>
//             ))}
//           </div>

//           <div
//             style={{
//               borderTop: "1px solid #494047",
//               paddingTop: "20px",
//               color: "#AFA3A5",
//               fontFamily: "Arial, sans-serif",
//               fontSize: "12px"
//             }}
//           >
//             © {new Date().getFullYear()} {companyName}. All rights reserved.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default ProfessionalTemplate;
function ProfessionalTemplate({ business, theme, design }) {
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
    primary: "#762D43",
    dark: "#29252A",
    gold: "#C49A6C",
    background: "#F7F4F1",
    surface: "#FFFFFF",
    text: "#29252A",
    muted: "#777078",
    line: "#E8DFD9"
  };

  const imageSrc = (image) =>
    typeof image === "string" ? image : image ? URL.createObjectURL(image) : "";

  const card = {
    background: c.surface,
    border: `1px solid ${c.line}`,
    padding: 26,
    height: "100%",
    borderRadius: 5,
    boxShadow: "0 8px 24px rgba(41,37,42,.05)"
  };

  return (
    <div style={{
      background: c.background,
      color: c.text,
      fontFamily: "Georgia, serif",
      minHeight: "100vh"
    }}>
      <div className="py-2 px-4 text-end small"
        style={{ background: c.dark, color: "#E9D9C7" }}>
        {contact.phone || "Contact our team"} {contact.email ? ` | ${contact.email}` : ""}
      </div>

      <nav className="navbar navbar-expand-lg px-4 py-3"
        style={{ background: "#fff", borderBottom: `3px solid ${c.gold}` }}>
        <a href="#home" className="navbar-brand fw-bold fs-3"
          style={{ color: c.primary }}>
          {company.companyName || "Your Business"}
        </a>
        <div className="ms-auto d-flex flex-wrap gap-4">
          {["about", "services", "portfolio", "reviews", "contact"].map((id) => (
            <a key={id} href={`#${id}`}
              className="text-decoration-none text-capitalize"
              style={{ color: c.dark, fontSize: 14 }}>
              {id}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="py-5 px-4"
        style={{
          background: `linear-gradient(100deg, ${c.dark} 0%, #49303A 65%, ${c.primary} 100%)`,
          color: "#fff"
        }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="mb-3" style={{ color: c.gold, letterSpacing: 3 }}>
                {company.industry || theme?.name || "PROFESSIONAL EXCELLENCE"}
              </div>
              <h1 className="display-3 fw-bold mb-4">
                {company.companyName || theme?.heroTitle || "A Standard of Excellence"}
              </h1>
              <p className="fs-5 mb-4" style={{ color: "#E9DDE0", lineHeight: 1.8 }}>
                {company.tagline || theme?.heroDescription || "Experience trusted expertise, thoughtful service and lasting results."}
              </p>
              <a href="#about" className="btn px-4 py-3"
                style={{ background: c.gold, color: c.dark, borderRadius: 2 }}>
                DISCOVER OUR COMPANY
              </a>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              {branding.logo ? (
                <img src={imageSrc(branding.logo)} alt="Business logo"
                  className="w-100"
                  style={{ maxHeight: 280, objectFit: "contain", background: "#fff", padding: 20 }} />
              ) : (
                <div className="d-flex align-items-center justify-content-center"
                  style={{ height: 250, border: `1px solid ${c.gold}`, color: c.gold, fontSize: 85 }}>
                  {theme?.icon || "◆"}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container py-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-4">
            <span className="small fw-bold" style={{ color: c.gold, letterSpacing: 3 }}>
              OUR COMPANY
            </span>
            <h2 className="display-5 fw-bold mt-2" style={{ color: c.primary }}>
              Built on Trust. Driven by Quality.
            </h2>
            <div style={{ width: 65, height: 3, background: c.gold }} />
          </div>
          <div className="col-lg-8">
            <p className="fs-5" style={{ color: c.muted, lineHeight: 2 }}>
              {company.aboutCompany || "Our company is committed to providing professional services through expertise, integrity and a focus on customer satisfaction."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ background: c.dark, color: "#fff" }}>
        <div className="container">
          <div className="row g-0 text-center">
            {[
              ["Projects Completed", stats.totalProjects],
              ["Clients Served", stats.totalClients],
              ["Years of Experience", stats.yearsOfExperience]
            ].map(([label, value], index) => (
              <div className="col-md-4" key={label}>
                <div className="p-4"
                  style={{ borderRight: index < 2 ? "1px solid #65545B" : "none" }}>
                  <h2 className="display-4 fw-bold" style={{ color: c.gold }}>
                    {value || "—"}{value ? "+" : ""}
                  </h2>
                  <p className="mb-0">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {branding.founderName && (
        <section className="py-5" style={{ background: "#EEE7E1" }}>
          <div className="container">
            <div className="row align-items-center justify-content-center g-4">
              <div className="col-md-4 text-center">
                {branding.founderPhoto ? (
                  <img src={imageSrc(branding.founderPhoto)} alt="Founder"
                    style={{ width: 230, height: 260, objectFit: "cover", border: `6px solid #fff` }} />
                ) : <div style={{ fontSize: 90 }}>👤</div>}
              </div>
              <div className="col-md-6">
                <span className="small fw-bold" style={{ color: c.gold, letterSpacing: 2 }}>
                  LEADERSHIP
                </span>
                <h2 className="display-6 fw-bold" style={{ color: c.primary }}>
                  {branding.founderName}
                </h2>
                <p style={{ color: c.muted, lineHeight: 1.9 }}>{branding.founderBio}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="services" className="container py-5">
        <div className="text-center mb-5">
          <span className="small fw-bold" style={{ color: c.gold, letterSpacing: 3 }}>OUR EXPERTISE</span>
          <h2 className="display-5 fw-bold" style={{ color: c.primary }}>Services & Solutions</h2>
        </div>
        <div className="row g-4">
          {services.length ? services.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div style={card}>
                <span className="fs-3" style={{ color: c.gold }}>0{index + 1}</span>
                <h4 className="fw-bold mt-3">{item.title || item.name || item}</h4>
                <p className="mb-0" style={{ color: c.muted, lineHeight: 1.8 }}>
                  {item.description || "Professional solutions shaped around your requirements."}
                </p>
              </div>
            </div>
          )) : <p className="text-center text-muted">Services will appear here.</p>}
        </div>
      </section>

      {portfolio.length > 0 && (
        <section id="portfolio" className="py-5" style={{ background: "#EEE7E1" }}>
          <div className="container">
            <div className="text-center mb-4">
              <span className="small fw-bold" style={{ color: c.gold, letterSpacing: 3 }}>SELECTED WORK</span>
              <h2 className="display-5 fw-bold" style={{ color: c.primary }}>Our Portfolio</h2>
            </div>
            <div className="row g-3">
              {portfolio.map((item, index) => (
                <div className="col-md-4" key={index}>
                  <div style={card}>
                    <h5 className="fw-bold">{item.title || item.projectName || `Project ${index + 1}`}</h5>
                    <p className="mb-0" style={{ color: c.muted }}>
                      {item.description || "A project delivered with care and expertise."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="container py-5">
          <h2 className="text-center display-6 fw-bold mb-4" style={{ color: c.primary }}>
            Project Gallery
          </h2>
          <div className="row g-3">
            {gallery.map((item, index) => (
              <div className="col-md-4" key={index}>
                <img src={imageSrc(item)} alt={`Gallery ${index + 1}`}
                  className="w-100"
                  style={{ height: 230, objectFit: "cover", border: `5px solid #fff` }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="py-5" style={{ background: "#EEE7E1" }}>
          <div className="container">
            <h2 className="text-center display-6 fw-bold mb-4" style={{ color: c.primary }}>
              Client Experiences
            </h2>
            <div className="row g-3">
              {reviews.map((review, index) => (
                <div className="col-md-4" key={index}>
                  <div style={card}>
                    <div style={{ color: c.gold, fontSize: 22 }}>★★★★★</div>
                    <p className="mt-3">“{review.comment || review.review || "Excellent professional service."}”</p>
                    <strong>{review.customerName || review.name || "Customer"}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="py-5"
        style={{ background: c.dark, color: "#fff", borderTop: `5px solid ${c.gold}` }}>
        <div className="container text-center">
          <span className="small" style={{ color: c.gold, letterSpacing: 3 }}>GET IN TOUCH</span>
          <h2 className="display-5 fw-bold my-3">Let's Discuss Your Requirements</h2>
          <p>Phone: {contact.phone || "Not provided"}</p>
          <p>Email: {contact.email || "Not provided"}</p>
          <p>Address: {contact.address || "Not provided"}</p>
          {contact.website && <p>Website: {contact.website}</p>}
          {contact.googleMapLink && (
            <a href={contact.googleMapLink} target="_blank" rel="noreferrer"
              className="btn mt-2 px-4 py-2"
              style={{ background: c.gold, color: c.dark, borderRadius: 2 }}>
              VIEW LOCATION
            </a>
          )}
        </div>
      </section>

      <footer className="text-center py-4"
        style={{ background: "#1B191C", color: "#E9D9C7" }}>
        <h5>{company.companyName || "Your Business"}</h5>
        <p className="mb-0">© {new Date().getFullYear()} • Professional Excellence</p>
      </footer>
    </div>
  );
}

export default ProfessionalTemplate;