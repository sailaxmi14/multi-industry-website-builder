
import React from "react";
import { Link } from "react-router-dom";
import {
  FaHospital,
  FaLaptopCode,
  FaHome,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";

const industries = [
  {
    title: "Healthcare",
    description: "Create professional healthcare websites.",
    icon: <FaHospital />,
  },
  {
    title: "IT & Software",
    description: "Build websites for technology businesses.",
    icon: <FaLaptopCode />,
  },
  {
    title: "Real Estate",
    description: "Showcase properties and real estate services.",
    icon: <FaHome />,
  },
  {
    title: "Restaurant",
    description: "Display menus and restaurant information.",
    icon: <FaUtensils />,
  },
];

const Home = () => {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <h1>Build Your Website Without Coding</h1>

          <p className="lead mt-3">
            Create a professional website for your business
            using our easy website builder.
          </p>

          <Link to="/register" className="btn btn-light btn-lg mt-3">
            Get Started <FaArrowRight className="ms-2" />
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Choose Your Industry</h2>

          <p className="text-muted">
            Select a category to build your business website.
          </p>
        </div>

        <div className="row g-4">
          {industries.map((industry, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card industry-card h-100 text-center p-4">
                <div
                  className="text-primary mb-3"
                  style={{ fontSize: "45px" }}
                >
                  {industry.icon}
                </div>

                <h5 className="fw-bold">
                  {industry.title}
                </h5>

                <p className="text-muted">
                  {industry.description}
                </p>

                <Link
                  to="/register"
                  className="btn btn-outline-primary mt-auto"
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold">
            Start Building Your Website Today
          </h2>

          <p className="text-muted mt-3">
            Register and access your personal dashboard.
          </p>

          <Link to="/register" className="btn btn-primary btn-lg mt-2">
            Create Account
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
