
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaHospital,
//   FaLaptopCode,
//   FaHome,
//   FaUtensils,
//   FaArrowRight,
// } from "react-icons/fa";

// import { useAuth } from "../context/AuthContext";

// const industries = [
//   {
//     title: "Healthcare",
//     description: "Create professional healthcare websites.",
//     icon: <FaHospital />,
//   },
//   {
//     title: "IT & Software",
//     description: "Build websites for technology businesses.",
//     icon: <FaLaptopCode />,
//   },
//   {
//     title: "Real Estate",
//     description: "Showcase properties and real estate services.",
//     icon: <FaHome />,
//   },
//   {
//     title: "Restaurant",
//     description: "Display menus and restaurant information.",
//     icon: <FaUtensils />,
//   },
// ];

// const Home = () => {
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const isLoggedIn = Boolean(user);

//   const handleIndustryClick = (industry) => {
//     if (isLoggedIn) {
//       // Save the selected industry for the business form.
//       sessionStorage.setItem("selectedIndustry", industry);

//       // Logged-in users go directly to the business form.
//       navigate("/business-form");
//     } else {
//       // Logged-out users must log in first.
//       navigate("/login", {
//         state: {
//           from: "/business-form",
//           selectedIndustry: industry,
//         },
//       });
//     }
//   };

//   const handleGetStarted = () => {
//     navigate(isLoggedIn ? "/dashboard" : "/register");
//   };

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="hero-section">
//         <div className="container">
//           <h1>Build Your Website Without Coding</h1>

//           <p className="lead mt-3">
//             Create a professional website for your business
//             using our easy website builder.
//           </p>

//           <button
//             type="button"
//             className="btn btn-light btn-lg mt-3"
//             onClick={handleGetStarted}
//           >
//             Get Started <FaArrowRight className="ms-2" />
//           </button>
//         </div>
//       </section>

//       {/* Industry Section */}
//       <section className="container py-5">
//         <div className="text-center mb-5">
//           <h2 className="fw-bold">Choose Your Industry</h2>

//           <p className="text-muted">
//             Select a category to build your business website.
//           </p>
//         </div>

//         <div className="row g-4">
//           {industries.map((industry) => (
//             <div
//               className="col-md-6 col-lg-3"
//               key={industry.title}
//             >
//               <div className="card industry-card h-100 text-center p-4">
//                 <div
//                   className="text-primary mb-3"
//                   style={{ fontSize: "45px" }}
//                 >
//                   {industry.icon}
//                 </div>

//                 <h5 className="fw-bold">
//                   {industry.title}
//                 </h5>

//                 <p className="text-muted">
//                   {industry.description}
//                 </p>

//                 <button
//                   type="button"
//                   className="btn btn-outline-primary mt-auto"
//                   onClick={() =>
//                     handleIndustryClick(industry.title)
//                   }
//                 >
//                   Get Started
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Bottom CTA */}
//       <section className="bg-white py-5">
//         <div className="container text-center">
//           <h2 className="fw-bold">
//             Start Building Your Website Today
//           </h2>

//           <p className="text-muted mt-3">
//             {isLoggedIn
//               ? "Choose an industry and start building your website."
//               : "Register and access your personal dashboard."}
//           </p>

//           <button
//             type="button"
//             className="btn btn-primary btn-lg mt-2"
//             onClick={handleGetStarted}
//           >
//             {isLoggedIn ? "Go to Dashboard" : "Create Account"}
//           </button>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Home;


import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const industries = [
  {
    title: "Healthcare",
    description: "Create a professional website for hospitals and clinics.",
    icon: "bi-hospital",
    className: "industry-healthcare",
  },
  {
    title: "IT & Software",
    description: "Showcase your technology products and services.",
    icon: "bi-laptop",
    className: "industry-technology",
  },
  {
    title: "Real Estate",
    description: "Present properties and grow your real estate business.",
    icon: "bi-house-door",
    className: "industry-realestate",
  },
  {
    title: "Restaurant",
    description: "Display your menu and restaurant details.",
    icon: "bi-cup-hot",
    className: "industry-restaurant",
  },
];

const features = [
  {
    icon: "bi-palette",
    title: "Professional Templates",
    description: "Choose from four fixed website designs.",
  },
  {
    icon: "bi-stars",
    title: "Industry Themes",
    description: "Designs that adapt to your business industry.",
  },
  {
    icon: "bi-phone",
    title: "Mobile Responsive",
    description: "Your website works across desktop and mobile.",
  },
  {
    icon: "bi-globe",
    title: "Your Own Website Link",
    description: "Publish your business website with a unique URL.",
  },
];

const steps = [
  {
    number: "01",
    icon: "bi-pencil-square",
    title: "Add Business Details",
    description: "Enter company information, services, images and contact details.",
  },
  {
    number: "02",
    icon: "bi-layout-text-window",
    title: "Choose a Template",
    description: "Explore four fixed designs with your industry theme.",
  },
  {
    number: "03",
    icon: "bi-credit-card",
    title: "Complete Checkout",
    description: "Select a pricing plan and complete the mock payment.",
  },
  {
    number: "04",
    icon: "bi-globe2",
    title: "Publish Your Website",
    description: "Receive your unique website link and share it with visitors.",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isLoggedIn = Boolean(user);

  const handleGetStarted = () => {
    navigate(isLoggedIn ? "/dashboard" : "/register");
  };

  const handleIndustryClick = (industry) => {
    sessionStorage.setItem("selectedIndustry", industry);

    if (isLoggedIn) {
      navigate("/business-form");
    } else {
      navigate("/login", {
        state: {
          from: "/business-form",
          selectedIndustry: industry,
        },
      });
    }
  };

  return (
    <main className="builder-home">

      {/* ================= HERO SECTION ================= */}

      <section className="builder-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            {/* LEFT CONTENT */}

            <div className="col-lg-7">
              <div className="builder-hero-content">

                <div className="builder-eyebrow">
                  <span className="builder-eyebrow-dot"></span>
                  SIMPLE WEBSITE BUILDING FOR EVERY BUSINESS
                </div>

                <h1>
                  Build your business website.
                  <span> No coding required.</span>
                </h1>

                <p className="builder-hero-description">
                  Create a professional online presence in simple steps.
                  Choose your industry, add your business details, select
                  a design and publish your website.
                </p>

                <div className="builder-hero-actions">

                  <button
                    type="button"
                    className="builder-primary-btn builder-hero-button"
                    onClick={handleGetStarted}
                  >
                    {isLoggedIn ? "Go to Dashboard" : "Start Building"}
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>

                  <a
                    href="#how-it-works"
                    className="builder-secondary-btn"
                  >
                    Explore how it works
                  </a>

                </div>

                <div className="builder-hero-trust">
                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Four fixed templates
                  </span>

                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Easy customization
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT WEBSITE PREVIEW */}

            <div className="col-lg-5">
              <div
                style={{
                  position: "relative",
                  padding: "15px",
                  maxWidth: "540px",
                  margin: "0 auto",
                }}
              >

                <div
                  style={{
                    background: "#ffffff",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 20px 60px rgba(40,50,100,0.15)",
                    border: "1px solid #e5e7eb",
                  }}
                >

                  {/* BROWSER HEADER */}

                  <div
                    style={{
                      padding: "16px 20px",
                      borderBottom: "1px solid #eeeeee",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: "#ff6b6b" }}>●</span>
                    <span style={{ color: "#ffc857" }}>●</span>
                    <span style={{ color: "#38c98b" }}>●</span>

                    <span
                      style={{
                        marginLeft: "12px",
                        color: "#64748b",
                        fontSize: "12px",
                      }}
                    >
                      your-business-website.com
                    </span>
                  </div>

                  {/* WEBSITE NAVIGATION */}

                  <div
                    style={{
                      padding: "20px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <strong
                      style={{
                        color: "#202b55",
                        fontSize: "17px",
                      }}
                    >
                      <i
                        className="bi bi-stars"
                        style={{ color: "#6045e8" }}
                      ></i>
                      {" "}YOUR BRAND
                    </strong>

                    <div
                      style={{
                        display: "flex",
                        gap: "15px",
                        color: "#64748b",
                        fontSize: "12px",
                      }}
                    >
                      <span>Home</span>
                      <span>Services</span>
                      <span>Contact</span>
                    </div>
                  </div>

                  {/* WEBSITE HERO CONTENT */}

                  <div
                    style={{
                      margin: "0 20px",
                      padding: "30px 22px",
                      borderRadius: "15px",
                      background: "linear-gradient(135deg,#f0edff,#e8eaff)",
                    }}
                  >
                    <span
                      style={{
                        color: "#6045e8",
                        fontSize: "11px",
                        fontWeight: "700",
                        letterSpacing: "2px",
                      }}
                    >
                      WELCOME TO OUR WEBSITE
                    </span>

                    <h2
                      style={{
                        color: "#202b55",
                        fontSize: "clamp(22px, 3vw, 32px)",
                        fontWeight: "800",
                        lineHeight: "1.25",
                        margin: "15px 0",
                      }}
                    >
                      Grow Your Business With Us
                    </h2>

                    <p
                      style={{
                        color: "#64748b",
                        fontSize: "13px",
                        lineHeight: "1.8",
                        marginBottom: "20px",
                      }}
                    >
                      Showcase your services, connect with customers
                      and build your professional online presence.
                    </p>

                    <button
                      type="button"
                      style={{
                        background: "#6045e8",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "12px 22px",
                        fontWeight: "600",
                        cursor: "default",
                      }}
                    >
                      Explore Services
                      <i className="bi bi-arrow-right ms-2"></i>
                    </button>

                  </div>

                  {/* SERVICE CARDS */}

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                      gap: "10px",
                      padding: "20px",
                    }}
                  >
                    {[
                      {
                        icon: "bi-award",
                        title: "Quality",
                      },
                      {
                        icon: "bi-people",
                        title: "Our Team",
                      },
                      {
                        icon: "bi-headset",
                        title: "Support",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        style={{
                          padding: "15px 5px",
                          textAlign: "center",
                          border: "1px solid #eeeeee",
                          borderRadius: "12px",
                          background: "#ffffff",
                        }}
                      >
                        <i
                          className={`bi ${item.icon}`}
                          style={{
                            fontSize: "24px",
                            color: "#6045e8",
                          }}
                        ></i>

                        <p
                          style={{
                            color: "#202b55",
                            fontSize: "12px",
                            fontWeight: "700",
                            margin: "8px 0 0",
                          }}
                        >
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>

                {/* FLOATING STATUS CARD */}

                <div
                  style={{
                    position: "absolute",
                    right: "0",
                    bottom: "0",
                    background: "#ffffff",
                    padding: "15px",
                    borderRadius: "14px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <i
                    className="bi bi-check-circle-fill"
                    style={{
                      color: "#20b981",
                      fontSize: "25px",
                    }}
                  ></i>

                  <div>
                    <strong
                      style={{
                        display: "block",
                        color: "#202b55",
                        fontSize: "13px",
                      }}
                    >
                      Ready to publish
                    </strong>

                    <small style={{ color: "#64748b" }}>
                      Your website, your identity
                    </small>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}

      <section className="builder-section" id="industries">
        <div className="container">

          <div className="builder-section-heading">
            <span className="builder-section-label">
              BUILT FOR YOUR INDUSTRY
            </span>

            <h2>What type of business do you run?</h2>

            <p>
              Select your business category to start creating a website
              that matches your industry.
            </p>
          </div>

          <div className="row g-4">
            {industries.map((industry) => (
              <div
                className="col-sm-6 col-xl-3"
                key={industry.title}
              >
                <article className="builder-industry-card">

                  <div
                    className={`builder-industry-icon ${industry.className}`}
                  >
                    <i className={`bi ${industry.icon}`}></i>
                  </div>

                  <h3>{industry.title}</h3>

                  <p>{industry.description}</p>

                  <button
                    type="button"
                    className="builder-text-link"
                    onClick={() => handleIndustryClick(industry.title)}
                  >
                    Create Website
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>

                </article>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section
        className="builder-how-section"
        id="how-it-works"
      >
        <div className="container">

          <div className="builder-section-heading">
            <span className="builder-section-label">
              SIMPLE PROCESS
            </span>

            <h2>Launch your website in four steps</h2>

            <p>
              Everything you need to create and publish your business website.
            </p>
          </div>

          <div className="row g-4">
            {steps.map((step) => (
              <div
                className="col-md-6 col-lg-3"
                key={step.number}
              >
                <div className="builder-step-card">

                  <span className="builder-step-number">
                    {step.number}
                  </span>

                  <div className="builder-step-icon">
                    <i className={`bi ${step.icon}`}></i>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section className="builder-section">
        <div className="container">

          <div className="builder-section-heading">
            <span className="builder-section-label">
              WHY WEBCraft
            </span>

            <h2>Everything you need to get online</h2>

            <p>
              Build, customize and publish your business website
              from one place.
            </p>
          </div>

          <div className="row g-4">
            {features.map((feature) => (
              <div
                className="col-sm-6 col-lg-3"
                key={feature.title}
              >
                <div className="builder-feature-card">

                  <div className="builder-feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="builder-final-cta">
        <div className="container">
          <div className="builder-final-cta-content">

            <span>
              YOUR BUSINESS DESERVES A GREAT WEBSITE
            </span>

            <h2>Ready to build your online presence?</h2>

            <p>
              Start creating a professional website for your business today.
            </p>

            <button
              type="button"
              className="builder-cta-button"
              onClick={handleGetStarted}
            >
              {isLoggedIn
                ? "Open Dashboard"
                : "Create Your Account"}

              <i className="bi bi-arrow-right ms-2"></i>
            </button>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;
