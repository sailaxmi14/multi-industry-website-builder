
// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Dashboard = () => {
//   const { user } = useAuth();

//   return (
//     <div className="container py-5">
//       <div className="mb-4">
//         <h2 className="fw-bold">
//           Welcome, {user?.name || "User"}!
//         </h2>

//         <p className="text-muted">
//           Welcome to your Website Builder Dashboard.
//           Manage your business website from here.
//         </p>
//       </div>

//       <div className="row g-4 mt-3">
//         {/* Business Profile */}
//         <div className="col-md-4">
//           <div className="card p-4 h-100 shadow-sm">
//             <h5>Business Profile</h5>
//             <p>
//               Add your company information, branding,
//               services, portfolio, statistics and reviews.
//             </p>

//             <Link
//               to="/business-form"
//               className="btn btn-primary mt-auto"
//             >
//               Create Business Website
//             </Link>
//           </div>
//         </div>

//         {/* Templates */}
//         <div className="col-md-4">
//           <div className="card p-4 h-100 shadow-sm">
//             <h5>Website Templates</h5>
//             <p>
//               Choose a professional website design
//               for your business industry.
//             </p>

//             <Link
//               to="/templates"
//               className="btn btn-primary mt-auto"
//             >
//               Choose Template
//             </Link>
//           </div>
//         </div>

//         {/* Pricing Plans */}
//         <div className="col-md-4">
//           <div className="card p-4 h-100 shadow-sm">
//             <h5>Pricing Plans</h5>
//             <p>
//               Explore Basic, Standard, Professional
//               and Premium website plans.
//             </p>

//             <Link
//               to="/templates"
//               className="btn btn-primary mt-auto"
//             >
//               View Plans
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import "../assets/styles/dashboard.css";

function Dashboard() {
  const { user } = useAuth();

  const [business, setBusiness] = useState(null);
  const [publishedWebsite, setPublishedWebsite] = useState(null);

  useEffect(() => {
    try {
      const savedBusiness = sessionStorage.getItem("businessData");
      const savedWebsite = sessionStorage.getItem("publishedWebsite");

      if (savedBusiness) {
        setBusiness(JSON.parse(savedBusiness));
      }

      if (savedWebsite) {
        setPublishedWebsite(JSON.parse(savedWebsite));
      }
    } catch (error) {
      console.error("Unable to load dashboard data:", error);
    }
  }, []);

  const businessName =
    business?.companyInfo?.companyName || "Your Business";

  const userName = user?.name || user?.username || "User";

  const hasBusiness = Boolean(
    business?.companyInfo?.companyName
  );

  const hasPublishedWebsite = Boolean(
    publishedWebsite?.slug || publishedWebsite?.url
  );

  const steps = [
    {
      number: "01",
      title: "Create your account",
      description: "Your account is ready.",
      completed: true,
      icon: "bi-person-check",
    },
    {
      number: "02",
      title: "Add business details",
      description: "Enter your company information.",
      completed: hasBusiness,
      icon: "bi-building",
    },
    {
      number: "03",
      title: "Choose a template",
      description: "Select your preferred website design.",
      completed: Boolean(sessionStorage.getItem("selectedPlan")),
      icon: "bi-palette",
    },
    {
      number: "04",
      title: "Publish your website",
      description: "Complete checkout and get your link.",
      completed: hasPublishedWebsite,
      icon: "bi-globe",
    },
  ];

  const completedSteps = steps.filter(
    (step) => step.completed
  ).length;

  const progress = (completedSteps / steps.length) * 100;

  const plans = [
    {
      name: "Basic",
      price: "₹999",
      icon: "bi-window",
      description: "A simple professional business website.",
    },
    {
      name: "Standard",
      price: "₹1,999",
      icon: "bi-layers",
      description: "Showcase your business and founder profile.",
    },
    {
      name: "Professional",
      price: "₹2,999",
      icon: "bi-briefcase",
      description: "Display projects, gallery and reviews.",
    },
    {
      name: "Premium",
      price: "₹3,999",
      icon: "bi-gem",
      description: "An enhanced website experience.",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        {/* Welcome section */}
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              YOUR WORKSPACE
            </span>

            <h1>Welcome back, {userName}!</h1>

            <p>
              Manage your business website and build your online presence.
            </p>
          </div>

          <Link to="/business-form" className="dashboard-primary-btn">
            <i className="bi bi-plus-lg"></i>
            Create Website
          </Link>
        </section>

        {/* Overview cards */}
        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon purple">
              <i className="bi bi-building"></i>
            </div>
            <div>
              <span>Business Profile</span>
              <h3>{hasBusiness ? "Completed" : "Not Started"}</h3>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon blue">
              <i className="bi bi-palette"></i>
            </div>
            <div>
              <span>Website Progress</span>
              <h3>{Math.round(progress)}%</h3>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon green">
              <i className="bi bi-globe"></i>
            </div>
            <div>
              <span>Website Status</span>
              <h3>{hasPublishedWebsite ? "Published" : "Not Published"}</h3>
            </div>
          </div>

        </section>

        {/* Website progress */}
        <section className="dashboard-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">GET STARTED</span>
              <h2>Website creation progress</h2>
              <p>Follow these steps to publish your business website.</p>
            </div>

            <span className="dashboard-progress-label">
              {completedSteps} of 4 completed
            </span>
          </div>

          <div className="dashboard-progress-track">
            <div
              className="dashboard-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="dashboard-steps">
            {steps.map((step) => (
              <div className="dashboard-step" key={step.number}>
                <div
                  className={`dashboard-step-icon ${
                    step.completed ? "completed" : ""
                  }`}
                >
                  <i className={`bi ${step.completed ? "bi-check-lg" : step.icon}`}></i>
                </div>

                <div>
                  <span className="dashboard-step-number">
                    STEP {step.number}
                  </span>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>

                <span
                  className={`dashboard-step-status ${
                    step.completed ? "done" : ""
                  }`}
                >
                  {step.completed ? "Done" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Main content */}
        <div className="dashboard-main-grid">

          {/* Business website card */}
          <section className="dashboard-content-card">
            <div className="dashboard-card-heading">
              <div>
                <span className="dashboard-eyebrow">YOUR BUSINESS</span>
                <h2>Business Profile</h2>
              </div>
              <i className="bi bi-building dashboard-heading-icon"></i>
            </div>

            <div className="dashboard-business-preview">
              <div className="dashboard-business-icon">
                <i className="bi bi-shop"></i>
              </div>

              <div>
                <h3>{businessName}</h3>
                <p>
                  {business?.companyInfo?.industry ||
                    "Add your business industry"}
                </p>
              </div>
            </div>

            <p className="dashboard-card-description">
              {hasBusiness
                ? "Your business information is saved. You can update it whenever required."
                : "Add your company details, services, branding and contact information to get started."}
            </p>

            <Link to="/business-form" className="dashboard-outline-btn">
              {hasBusiness ? "Edit Business Details" : "Complete Business Profile"}
              <i className="bi bi-arrow-right"></i>
            </Link>
          </section>

          {/* Published website card */}
          <section className="dashboard-content-card">
            <div className="dashboard-card-heading">
              <div>
                <span className="dashboard-eyebrow">YOUR WEBSITE</span>
                <h2>Publication Status</h2>
              </div>
              <i className="bi bi-globe dashboard-heading-icon"></i>
            </div>

            {hasPublishedWebsite ? (
              <>
                <div className="dashboard-published-status">
                  <i className="bi bi-check-circle-fill"></i>
                  Website published
                </div>

                <p className="dashboard-card-description">
                  Your website link is available.
                </p>

                <Link
                  to={`/site/${publishedWebsite.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="dashboard-outline-btn"
                >
                  View Website
                  <i className="bi bi-box-arrow-up-right"></i>
                </Link>
              </>
            ) : (
              <>
                <div className="dashboard-unpublished-status">
                  <i className="bi bi-clock-history"></i>
                  Not published yet
                </div>

                <p className="dashboard-card-description">
                  Choose a design and complete the checkout process to publish your website.
                </p>

                <Link to="/templates" className="dashboard-outline-btn">
                  Explore Templates
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </>
            )}
          </section>

        </div>

        {/* Plans */}
        <section className="dashboard-section dashboard-plans-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">PRICING OPTIONS</span>
              <h2>Choose your website plan</h2>
              <p>Find the right features for your business.</p>
            </div>

            <Link to="/templates" className="dashboard-text-link">
              View All Templates
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="dashboard-plan-grid">
            {plans.map((plan) => (
              <div className="dashboard-plan-card" key={plan.name}>
                <div className="dashboard-plan-icon">
                  <i className={`bi ${plan.icon}`}></i>
                </div>

                <h3>{plan.name}</h3>
                <h2>{plan.price}</h2>
                <p>{plan.description}</p>

                <Link to="/templates" className="dashboard-plan-link">
                  Explore Plan
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Quick actions */}
        <section className="dashboard-quick-actions">
          <div>
            <span className="dashboard-eyebrow">QUICK ACTIONS</span>
            <h2>What would you like to do?</h2>
          </div>

          <div className="dashboard-action-buttons">
            <Link to="/business-form">
              <i className="bi bi-pencil-square"></i>
              Edit Business
            </Link>

            <Link to="/templates">
              <i className="bi bi-grid"></i>
              Browse Templates
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Dashboard;
