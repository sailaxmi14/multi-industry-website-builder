import ContactLinks from "../ContactLinks";

import {
  getGoogleMapEmbedUrl
} from "../../../utils/googleMaps";

function StandardTemplate({ business, theme }) {
  const company = business?.companyInfo || {};

  const branding = business?.brandingFounder || {};

  const services =
    business?.servicesPortfolio?.services || [];

  const stats = business?.businessStats || {};

  const contact = business?.contactDetails || {};

  const companyName =
    company.companyName || "Your Business";

  // Safely get image URL
  const getImageUrl = (image) => {
    if (!image) return "";

    if (typeof image === "string") {
      return image;
    }

    if (image.url) {
      return image.url;
    }

    if (image.preview) {
      return image.preview;
    }

    return "";
  };

  // Company logo and founder photo
  const logoUrl = getImageUrl(branding.logo);

  const founderPhotoUrl = getImageUrl(
    branding.founderPhoto
  );

  // Google Maps integration
  const mapUrl = getGoogleMapEmbedUrl(
    contact.googleMapLink,
    contact.address
  );

  return (
    <div
      className="standard-website"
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
        style={{
          backgroundColor: theme.primaryColor
        }}
      >
        <div className="container-fluid">

          <a
            className="navbar-brand fw-bold"
            href="#home"
          >
            {logoUrl && (
              <img
                src={logoUrl}
                alt="Company Logo"
                style={{
                  width: "40px",
                  height: "40px",
                  objectFit: "contain",
                  marginRight: "10px"
                }}
              />
            )}

            {companyName}
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#standardNavbar"
            aria-controls="standardNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="standardNavbar"
          >
            <div className="navbar-nav ms-auto">

              <a
                href="#home"
                className="nav-link text-white"
              >
                Home
              </a>

              <a
                href="#about"
                className="nav-link text-white"
              >
                About
              </a>

              <a
                href="#services"
                className="nav-link text-white"
              >
                Services
              </a>

              <a
                href="#founder"
                className="nav-link text-white"
              >
                Founder
              </a>

              <a
                href="#contact"
                className="nav-link text-white"
              >
                Contact
              </a>

            </div>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="text-center py-5 px-3"
        style={{
          background:
            theme.heroGradient || theme.primaryColor,
          color: "#ffffff",
          minHeight: "350px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <h1 className="display-4 fw-bold">
          {companyName}
        </h1>

        <p className="lead mt-3">
          {company.tagline || theme.heroDescription}
        </p>

        <a
          href="#services"
          className="btn btn-light btn-lg mt-3"
        >
          Explore Our Services
        </a>

      </section>

      {/* About Company */}
      <section
        id="about"
        className="container py-5"
      >

        <h2
          className="text-center mb-4"
          style={{
            color: theme.primaryColor
          }}
        >
          About Our Company
        </h2>

        <p
          className="text-center mx-auto"
          style={{
            maxWidth: "850px"
          }}
        >
          {company.aboutCompany ||
            "We provide professional and reliable services to our customers."}
        </p>

      </section>

      {/* Services */}
      <section
        id="services"
        className="py-5"
        style={{
          backgroundColor: theme.secondaryColor
        }}
      >

        <div className="container">

          <h2
            className="text-center mb-4"
            style={{
              color: theme.primaryColor
            }}
          >
            Our Services
          </h2>

          <div className="row">

            {services.length > 0 ? (
              services.map((service, index) => (
                <div
                  className="col-md-4 mb-3"
                  key={service.id || index}
                >

                  <div className="card h-100 shadow-sm border-0">

                    <div className="card-body text-center p-4">

                      <h5>
                        {typeof service === "string"
                          ? service
                          : service.name ||
                            service.title ||
                            "Our Service"}
                      </h5>

                      <p>
                        {typeof service === "string"
                          ? "Quality service for our customers."
                          : service.description ||
                            "Quality service for our customers."}
                      </p>

                    </div>

                  </div>

                </div>
              ))
            ) : (
              <p className="text-center">
                Services will appear here.
              </p>
            )}

          </div>

        </div>

      </section>

      {/* Business Statistics */}
      <section className="container py-5">

        <h2
          className="text-center mb-4"
          style={{
            color: theme.primaryColor
          }}
        >
          Our Business Statistics
        </h2>

        <div className="row text-center">

          {[
            {
              label: "Projects",
              value: stats.totalProjects
            },
            {
              label: "Clients",
              value: stats.totalClients
            },
            {
              label: "Years of Experience",
              value: stats.yearsOfExperience
            }
          ]
            .filter(
              (item) =>
                item.value !== undefined &&
                item.value !== null &&
                item.value !== ""
            )
            .map((item) => (
              <div
                className="col-md mb-3"
                key={item.label}
              >

                <div className="card shadow-sm border-0 p-4 h-100">

                  <h2
                    style={{
                      color: theme.primaryColor
                    }}
                  >
                    {Number(item.value) || 0}+
                  </h2>

                  <p className="mb-0">
                    {item.label}
                  </p>

                </div>

              </div>
            ))}

        </div>

      </section>

      {/* Founder Details */}
      <section
        id="founder"
        className="py-5"
        style={{
          backgroundColor: theme.secondaryColor
        }}
      >

        <div className="container">

          <h2
            className="text-center mb-4"
            style={{
              color: theme.primaryColor
            }}
          >
            Meet Our Founder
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
                <div className="display-1">
                  👤
                </div>
              )}

            </div>

            <div className="col-md-6">

              <h3>
                {branding.founderName || "Our Founder"}
              </h3>

              {branding.founderDesignation && (
                <h6 className="text-muted mb-3">
                  {branding.founderDesignation}
                </h6>
              )}

              <p>
                {branding.founderBio ||
                  "Our founder is committed to providing excellent services."}
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Contact Details and Google Maps */}
      <section
        id="contact"
        className="container py-5"
      >

        <h2
          className="text-center mb-4"
          style={{
            color: theme.primaryColor
          }}
        >
          Contact Us
        </h2>

        <div className="row">

          {/* Clickable Contact Details */}
          <div className="col-md-6 mb-4">

            <ContactLinks contact={contact} />

          </div>

          {/* Google Maps */}
          <div className="col-md-6">

            {mapUrl ? (
              <iframe
                title="Business Location"
                src={mapUrl}
                width="100%"
                height="250"
                style={{
                  border: 0,
                  borderRadius: "10px"
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <p className="text-muted">
                Business location is currently unavailable.
              </p>
            )}

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer
        className="text-center py-4"
        style={{
          backgroundColor: theme.primaryColor,
          color: "#ffffff"
        }}
      >
        © {new Date().getFullYear()} {companyName}.
        All rights reserved.
      </footer>

    </div>
  );
}

export default StandardTemplate;