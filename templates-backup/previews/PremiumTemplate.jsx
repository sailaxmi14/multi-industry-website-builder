import { getGoogleMapEmbedUrl } from "../../../utils/googleMaps";
import React from "react";

function PremiumTemplate({ business, theme }) {
  const company = business?.companyInfo || {};
  const branding = business?.brandingFounder || {};
  const servicesData = business?.servicesPortfolio || {};
  const stats = business?.businessStats || {};
  const reviewsData = business?.reviewsTestimonials || {};
  const contact = business?.contactDetails || {};

  const services = servicesData.services || [];
  const portfolio = servicesData.portfolio || [];
  const gallery = servicesData.gallery || [];
  const reviews = reviewsData.reviews || [];

  const companyName = company.companyName || "Your Business";
  const primaryColor = theme?.primaryColor || "#4f46e5";
  const secondaryColor = theme?.secondaryColor || "#312e81";
  const accentColor = theme?.accentColor || "#f59e0b";
  const backgroundColor = theme?.backgroundColor || "#f8fafc";
  const textColor = theme?.textColor || "#1e293b";

  const getImageUrl = (image) => {
    if (!image) return "";
    if (typeof image === "string") return image;
    return image.url || image.preview || "";
  };
const mapUrl = getGoogleMapEmbedUrl(
  contact.googleMapLink,
  contact.address
);
  
  return (
    <div
      className="website-template premium-template"
      style={{
        backgroundColor,
        color: textColor,
        fontFamily: theme?.fontFamily || "Arial, sans-serif"
      }}
    >
      {/* Navigation */}
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{ backgroundColor: secondaryColor }}
      >
        <div className="container">
          <a className="navbar-brand" href="#premium-home">
            {getImageUrl(branding.logo) && (
              <img
                src={getImageUrl(branding.logo)}
                alt="Business logo"
                style={{
                  width: 45,
                  height: 45,
                  objectFit: "contain",
                  marginRight: 10
                }}
              />
            )}
            {companyName}
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#premiumNavbar"
            aria-controls="premiumNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            className="collapse navbar-collapse"
            id="premiumNavbar"
          >
            <ul className="navbar-nav ms-auto">
              {[
                ["Home", "#premium-home"],
                ["About", "#premium-about"],
                ["Services", "#premium-services"],
                ["Portfolio", "#premium-portfolio"],
                ["Contact", "#premium-contact"]
              ].map(([label, link]) => (
                <li className="nav-item" key={label}>
                  <a className="nav-link" href={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Premium Hero */}
      <section
        id="premium-home"
        className="hero-section"
        style={{
          background: theme?.heroGradient ||
            `linear-gradient(120deg, ${secondaryColor}, ${primaryColor})`,
          color: "#ffffff",
          minHeight: 500,
          justifyContent: "center"
        }}
      >
        <div className="container">
          <span
            className="badge rounded-pill mb-3 p-2"
            style={{
              backgroundColor: accentColor,
              color: "#ffffff"
            }}
          >
            PREMIUM EXPERIENCE
          </span>

          <h1>
            {theme?.heroTitle || company.tagline || companyName}
          </h1>

          <p className="mt-3">
            {company.tagline ||
              theme?.heroDescription ||
              "Welcome to our professional business website."}
          </p>

          <a
            href="#premium-contact"
            className="btn mt-3"
            style={{
              backgroundColor: accentColor,
              color: "#ffffff",
              border: "none"
            }}
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* About */}
      <section id="premium-about">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span
                style={{
                  color: primaryColor,
                  fontWeight: "bold"
                }}
              >
                ABOUT OUR COMPANY
              </span>

              <h2 className="mt-2">Who We Are</h2>

              <p>
                {company.aboutCompany ||
                  "We are dedicated to providing excellent services and creating valuable experiences for our customers."}
              </p>
            </div>

            <div className="col-lg-5">
              <div
                className="p-4 rounded-4 shadow-sm"
                style={{
                  backgroundColor: "#ffffff",
                  borderTop: `5px solid ${accentColor}`
                }}
              >
                <h4>{companyName}</h4>
                <p className="mb-0">
                  {company.tagline ||
                    "Quality, trust and excellence."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      {(branding.founderName ||
        branding.founderBio ||
        getImageUrl(branding.founderPhoto)) && (
        <section
          style={{ backgroundColor: "#ffffff" }}
        >
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-md-4 text-center">
                {getImageUrl(branding.founderPhoto) ? (
                  <img
                    src={getImageUrl(branding.founderPhoto)}
                    alt={branding.founderName || "Founder"}
                    className="rounded-circle shadow"
                    style={{
                      width: 220,
                      height: 220,
                      objectFit: "cover"
                    }}
                  />
                ) : (
                  <div
                    className="rounded-circle mx-auto d-flex align-items-center justify-content-center"
                    style={{
                      width: 180,
                      height: 180,
                      backgroundColor: primaryColor,
                      color: "#ffffff",
                      fontSize: 45
                    }}
                  >
                    {branding.founderName?.charAt(0) || "F"}
                  </div>
                )}
              </div>

              <div className="col-md-8">
                <span style={{ color: primaryColor }}>
                  OUR LEADERSHIP
                </span>

                <h2 className="mt-2">
                  {branding.founderName || "Our Founder"}
                </h2>

                <p>
                  {branding.founderBio ||
                    "Our founder is committed to delivering quality and excellence."}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Statistics */}
      <section
        style={{
          backgroundColor: secondaryColor,
          color: "#ffffff"
        }}
      >
        <div className="container">
          <h2 className="text-center mb-4">
            Our Achievements
          </h2>

          <div className="row g-4 text-center">
            {[
              {
                label: "Projects Completed",
                value: stats.totalProjects || 0
              },
              {
                label: "Happy Clients",
                value: stats.totalClients || 0
              },
              {
                label: "Years of Experience",
                value: stats.yearsOfExperience || 0
              }
            ].map((item) => (
              <div className="col-md-4" key={item.label}>
                <div
                  className="p-4 rounded-4"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)"
                  }}
                >
                  <h2 style={{ color: accentColor }}>
                    {item.value}+
                  </h2>
                  <p className="mb-0">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="premium-services">
        <div className="container">
          <h2 className="text-center mb-4">
            Our Premium Services
          </h2>

          <div className="row g-4">
            {services.length > 0 ? (
              services.map((service, index) => (
                <div className="col-md-4" key={service.id || index}>
                  <div
                    className="service-card"
                    style={{
                      borderTop: `4px solid ${primaryColor}`
                    }}
                  >
                    <h4>
                      {typeof service === "string"
                        ? service
                        : service.name || service.title}
                    </h4>

                    <p className="mb-0">
                      {typeof service === "object"
                        ? service.description
                        : ""}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                No services added yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section
        id="premium-portfolio"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <h2 className="text-center mb-4">
            Our Portfolio
          </h2>

          <div className="row g-4">
            {portfolio.length > 0 ? (
              portfolio.map((project, index) => (
                <div className="col-md-4" key={project.id || index}>
                  <div className="portfolio-card">
                    <h4>
                      {typeof project === "string"
                        ? project
                        : project.name || project.title}
                    </h4>

                    <p className="mb-0">
                      {typeof project === "object"
                        ? project.description
                        : ""}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                No portfolio projects added yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section>
          <div className="container">
            <h2 className="text-center mb-4">
              Our Gallery
            </h2>

            <div className="row g-3">
              {gallery.map((image, index) => {
                const imageUrl = getImageUrl(image);

                return imageUrl ? (
                  <div
                    className="col-6 col-md-4"
                    key={image.id || index}
                  >
                    <img
                      src={imageUrl}
                      alt={`Gallery ${index + 1}`}
                      className="gallery-image shadow-sm"
                    />
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <section
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <h2 className="text-center mb-4">
            Client Testimonials
          </h2>

          <div className="row g-4">
            {reviews.length > 0 ? (
              reviews.map((review, index) => (
                <div className="col-md-4" key={review.id || index}>
                  <div
                    className="review-card"
                    style={{
                      borderBottom: `4px solid ${accentColor}`
                    }}
                  >
                    <p>
                      "{typeof review === "string"
                        ? review
                        : review.comment || review.review || ""}"
                    </p>

                    <h6 className="mb-0">
                      {typeof review === "object"
                        ? review.name || review.customerName || "Customer"
                        : "Customer"}
                    </h6>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                Customer testimonials will appear here.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="premium-contact"
        style={{
          backgroundColor: secondaryColor,
          color: "#ffffff"
        }}
      >
        <div className="container">
          <h2 className="text-center mb-4">
            Get In Touch
          </h2>

          <div className="row g-4">
            <div className="col-md-6">
              <h4>{companyName}</h4>

              <p>
                <strong>Phone:</strong>{" "}
                {contact.phone || "Not provided"}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {contact.email || "Not provided"}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {contact.address || "Not provided"}
              </p>

              {contact.website && (
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#ffffff" }}
                  >
                    Visit Website
                  </a>
                </p>
              )}

              <div className="d-flex flex-wrap gap-3">
                {Object.entries(contact.socialLinks || {}).map(
                  ([platform, url]) =>
                    url ? (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: accentColor }}
                      >
                        {platform}
                      </a>
                    ) : null
                )}
              </div>
            </div>

            <div className="col-md-6">
              {mapUrl ? (
                <iframe
                  title="Business Location"
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div
                  className="p-4 rounded"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)"
                  }}
                >
                  <p className="mb-0">
                    Add a Google Maps link to display your business location.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#111827",
          color: "#ffffff"
        }}
      >
        <div className="container">
          <h5>{companyName}</h5>

          <p className="mb-0">
            © {new Date().getFullYear()} {companyName}.
            All rights reserved.
          </p>
        </div>
      </footer>

      {/* Premium Visual Effects */}
      <style>{`
        .premium-template {
          scroll-behavior: smooth;
        }

        .premium-template .service-card,
        .premium-template .portfolio-card,
        .premium-template .review-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .premium-template .service-card:hover,
        .premium-template .portfolio-card:hover,
        .premium-template .review-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 28px rgba(0,0,0,0.12);
        }

        .premium-template a {
          text-decoration: none;
        }

        .premium-template .gallery-image {
          transition: transform 0.25s ease;
        }

        .premium-template .gallery-image:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}

export default PremiumTemplate;
