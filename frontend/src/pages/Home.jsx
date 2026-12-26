import { LuArrowRight } from "react-icons/lu";
import { Link } from "react-router-dom";

import AfterLaunch from "../components/marketing/AfterLaunch";
import ClosingCall from "../components/marketing/ClosingCall";
import ExampleStage from "../components/marketing/ExampleStage";
import HowItWorks from "../components/marketing/HowItWorks";
import PlanStack from "../components/marketing/PlanStack";
import TierShowcase from "../components/marketing/TierShowcase";
import useHashScroll from "../components/marketing/useHashScroll";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { plans } from "../data/plans";
import { formatPrice } from "../utils/format";

import "../assets/styles/marketing/home.css";

function Home() {
  const { isAuthenticated } = useAuth();

  usePageTitle("");
  useHashScroll();

  return (
    <>
      <section className="home-hero">
        <div className="page-wrap home-row">
          <div className="home-intro">
            <h1>Your business website, live today</h1>
            <p>
              Enter your details once and choose a design made for your
              industry. You get your own link and easy editing. No code
              needed.
            </p>

            <div className="home-actions">
              <Link
                to={isAuthenticated ? "/dashboard" : "/register"}
                className="btn btn-primary btn-lg"
              >
                {isAuthenticated ? "Open Dashboard" : "Create Your Website"}
              </Link>
              <Link to="/examples" className="btn btn-outline-primary btn-lg">
                See Examples <LuArrowRight aria-hidden="true" />
              </Link>
            </div>

            <p className="home-price">
              From {formatPrice(plans[0].price)} per website, paid once
            </p>
          </div>

          <ExampleStage />
        </div>
      </section>

      <HowItWorks />
      <TierShowcase />
      <AfterLaunch />
      <PlanStack />

      <ClosingCall />
    </>
  );
}

export default Home;
