import ContactLinks from "../ContactLinks";

function BasicTemplate({ business, theme }) {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const services =
    business?.servicesPortfolio?.services || [];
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

  // Get company logo
  const logoUrl = getImageUrl(branding.logo);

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
        className="navbar navbar-expand-lg navbar-dark px-4"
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
            data-bs-target="#basicNavbar"
            aria-controls="basicNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="basicNavbar"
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
          minHeight: "300px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <h1 className="display-5 fw-bold">
          {companyName}
        </h1>

        <h5 className="mt-3">
          {company.tagline || theme.heroDescription}
        </h5>

        <a
          href="#services"
          className="btn btn-light mt-4 px-4"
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
          className="fw-bold mb-3"
          style={{
            color: theme.primaryColor
          }}
        >
          About Us
        </h2>

        <p>
          {company.aboutCompany ||
            "We provide reliable and professional services to our customers."}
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
            className="fw-bold mb-4"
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

                  <div className="card h-100 shadow-sm">

                    <div className="card-body">

                      <h5 className="fw-bold">
                        {typeof service === "string"
                          ? service
                          : service.name ||
                            service.title ||
                            "Our Service"}
                      </h5>

                      <p className="mb-0">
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
              <div className="col-12">
                <p>
                  Business services will appear here.
                </p>
              </div>
            )}

          </div>

        </div>

      </section>

      {/* Contact Details */}
      <section
        id="contact"
        className="container py-5"
      >

        <h2
          className="fw-bold mb-4"
          style={{
            color: theme.primaryColor
          }}
        >
          Contact Us
        </h2>

        <ContactLinks contact={contact} />

      </section>

      {/* Footer */}
      <footer
        className="text-center py-3"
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

export default BasicTemplate;