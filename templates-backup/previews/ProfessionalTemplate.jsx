import { getGoogleMapEmbedUrl } from "../../../utils/googleMaps";
function ProfessionalTemplate({ business, theme }) {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const stats = business?.businessStats || {};
  const servicesData = business?.servicesPortfolio || {};
  const contact = business?.contactDetails || {};
  const reviewsData = business?.reviewsTestimonials || {};

  const services = servicesData.services || [];
  const portfolio = servicesData.portfolio || [];
  const gallery = servicesData.gallery || [];
  const reviews = reviewsData.reviews || [];

  const companyName = company.companyName || "Your Business";

  const getImageUrl = (image) => {
    if (!image) return "";
    if (typeof image === "string") return image;
    return image.url || image.preview || "";
  };

  const logoUrl = getImageUrl(branding.logo);
  const founderPhotoUrl = getImageUrl(branding.founderPhoto);

  const mapUrl = getGoogleMapEmbedUrl(
  contact.googleMapLink,
  contact.address
);
  return (
    <div
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: theme.fontFamily,
        minHeight: "100vh"
      }}
    >
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg navbar-dark px-4 py-3"
        style={{ backgroundColor: theme.primaryColor }}
      >
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#home">
            {logoUrl && (
              <img
                src={logoUrl}
                alt="Logo"
                width="40"
                height="40"
                className="me-2"
                style={{ objectFit: "contain" }}
              />
            )}
            {companyName}
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#professionalNavbar"
            aria-controls="professionalNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="professionalNavbar"
          >
            <div className="navbar-nav ms-auto">
              <a className="nav-link text-white" href="#home">Home</a>
              <a className="nav-link text-white" href="#about">About</a>
              <a className="nav-link text-white" href="#services">Services</a>
              <a className="nav-link text-white" href="#portfolio">Portfolio</a>
              <a className="nav-link text-white" href="#reviews">Reviews</a>
              <a className="nav-link text-white" href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="text-center py-5 px-3"
        style={{
          background: theme.heroGradient,
          color: "#fff",
          minHeight: "400px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <h1 className="display-3 fw-bold">{companyName}</h1>

        <p className="lead mt-3">
          {company.tagline || theme.heroDescription}
        </p>

        <a href="#contact" className="btn btn-light btn-lg mt-3">
          Contact Us
        </a>
      </section>

      {/* About */}
      <section id="about" className="container py-5">
        <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
          About Us
        </h2>

        <p className="text-center mx-auto" style={{ maxWidth: "850px" }}>
          {company.aboutCompany ||
            "We are dedicated to providing excellent services and customer satisfaction."}
        </p>
      </section>

      {/* Founder */}
      <section
        className="py-5"
        style={{ backgroundColor: theme.secondaryColor }}
      >
        <div className="container">
          <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
            Our Founder
          </h2>

          <div className="row justify-content-center align-items-center">
            <div className="col-md-4 text-center mb-3">
              {founderPhotoUrl ? (
                <img
                  src={founderPhotoUrl}
                  alt={branding.founderName || "Founder"}
                  className="img-fluid rounded-circle shadow"
                  style={{
                    width: "190px",
                    height: "190px",
                    objectFit: "cover"
                  }}
                />
              ) : (
                <div className="display-1">👤</div>
              )}
            </div>

            <div className="col-md-6">
              <h3>{branding.founderName || "Founder Name"}</h3>
              <p>{branding.founderBio || "Founder information will appear here."}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="container py-5">
        <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
          Our Achievements
        </h2>

        <div className="row text-center">
          {[
            { label: "Projects", value: stats.totalProjects },
            { label: "Clients", value: stats.totalClients },
            { label: "Years of Experience", value: stats.yearsOfExperience }
          ].map((item) => (
            <div className="col-md-4 mb-3" key={item.label}>
              <div className="card shadow-sm border-0 p-4 h-100">
                <h2 style={{ color: theme.primaryColor }}>
                  {Number(item.value) || 0}+
                </h2>
                <p className="mb-0">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {stats.achievements && (
          <p className="text-center mt-3">{stats.achievements}</p>
        )}
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-5"
        style={{ backgroundColor: theme.secondaryColor }}
      >
        <div className="container">
          <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
            Our Services
          </h2>

          <div className="row">
            {services.length ? (
              services.map((service, index) => (
                <div className="col-md-4 mb-3" key={service.id || index}>
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body p-4 text-center">
                      <h5>
                        {typeof service === "string"
                          ? service
                          : service.name || service.title || "Our Service"}
                      </h5>

                      <p>
                        {typeof service === "string"
                          ? "Quality service for our customers."
                          : service.description || ""}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">Services will appear here.</p>
            )}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="container py-5">
        <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
          Our Portfolio
        </h2>

        <div className="row">
          {portfolio.length ? (
            portfolio.map((project, index) => (
              <div className="col-md-4 mb-3" key={project.id || index}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5>
                      {typeof project === "string"
                        ? project
                        : project.name || project.title || "Project"}
                    </h5>

                    <p>
                      {typeof project === "string"
                        ? ""
                        : project.description || ""}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">Portfolio projects will appear here.</p>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section
        className="py-5"
        style={{ backgroundColor: theme.secondaryColor }}
      >
        <div className="container">
          <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
            Image Gallery
          </h2>

          <div className="row">
            {gallery.length ? (
              gallery.map((image, index) => {
                const imageUrl = getImageUrl(image);

                return imageUrl ? (
                  <div className="col-md-4 col-sm-6 mb-3" key={image.id || index}>
                    <img
                      src={imageUrl}
                      alt={`Gallery image ${index + 1}`}
                      className="img-fluid rounded shadow-sm w-100"
                      style={{ height: "230px", objectFit: "cover" }}
                    />
                  </div>
                ) : null;
              })
            ) : (
              <p className="text-center">Gallery images will appear here.</p>
            )}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="container py-5">
        <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
          Customer Reviews
        </h2>

        <div className="row">
          {reviews.length ? (
            reviews.map((review, index) => (
              <div className="col-md-4 mb-3" key={review.id || index}>
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <p>
                      “
                      {typeof review === "string"
                        ? review
                        : review.comment || review.review || review.message || ""}
                      ”
                    </p>

                    <h6 className="mb-0">
                      {typeof review === "string"
                        ? "Customer"
                        : review.customerName || review.name || "Customer"}
                    </h6>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">Customer reviews will appear here.</p>
          )}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-5"
        style={{ backgroundColor: theme.secondaryColor }}
      >
        <div className="container">
          <h2 className="text-center mb-4" style={{ color: theme.primaryColor }}>
            Contact Us
          </h2>

          <div className="row">
            <div className="col-md-6 mb-4">
              <p><strong>Phone:</strong> {contact.phone || "Not provided"}</p>
              <p><strong>Email:</strong> {contact.email || "Not provided"}</p>
              <p><strong>Address:</strong> {contact.address || "Not provided"}</p>

              {contact.website && (
                <p>
                  <strong>Website:</strong>{" "}
                  <a href={contact.website} target="_blank" rel="noreferrer">
                    {contact.website}
                  </a>
                </p>
              )}

              {contact.socialLinks &&
                Object.entries(contact.socialLinks).map(([platform, link]) =>
                  link ? (
                    <p key={platform}>
                      <strong>{platform}:</strong>{" "}
                      <a href={link} target="_blank" rel="noreferrer">
                        Visit {platform}
                      </a>
                    </p>
                  ) : null
                )}
            </div>

            <div className="col-md-6">
              {mapUrl ? (
                <iframe
                  title="Business Location"
                  src={mapUrl}
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <p className="text-muted">
                  Add a full Google Maps URL to show your business location.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-center py-4"
        style={{ backgroundColor: theme.primaryColor, color: "#fff" }}
      >
        © {new Date().getFullYear()} {companyName}. All rights reserved.
      </footer>
    </div>
  );
}

export default ProfessionalTemplate;
