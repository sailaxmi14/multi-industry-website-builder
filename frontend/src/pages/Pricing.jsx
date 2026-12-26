import { LuCheck, LuFlaskConical } from "react-icons/lu";
import { Link } from "react-router-dom";

import ClosingCall from "../components/marketing/ClosingCall";
import ComparisonTable from "../components/marketing/ComparisonTable";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { plans } from "../data/plans";
import { formatPrice } from "../utils/format";

import "../assets/styles/marketing/pricing.css";

const everyWebsite = [
  "Your own link and QR code",
  "Unlimited edits", "WhatsApp button", "Opening hours", "Customer questions",
  "Works on every screen size"
];

function Pricing() {
  const { isAuthenticated } = useAuth();

  usePageTitle("Pricing");

  return (
    <>
      <section className="page-wrap public-head">
        <h1>One price per website</h1>
        <p>
          Pay when you publish. There is no monthly fee, and you can edit your
          website as often as you like.
        </p>
        <p className="test-mode">
          <LuFlaskConical aria-hidden="true" />
          <span>
            <strong>Payments run in test mode.</strong> No real money is
            charged, so never use your own card.
          </span>
        </p>
      </section>

      <section className="page-wrap plan-cards" aria-label="Templates">
        {plans.map((plan, index) => (
          <article
            key={plan.name}
            className={index === plans.length - 1 ? "is-dark" : ""}
          >
            <h2>{plan.name}</h2>
            <p className="plan-price">{formatPrice(plan.price)}</p>
            <p>{plan.summary}</p>

            <div className="plan-adds">
              <p>{index ? `Everything in ${plans[index - 1].name}, and` : "Includes"}</p>
              <ul>
                {plan.adds.map((name) => (
                  <li key={name}><LuCheck aria-hidden="true" /> {name}</li>
                ))}
              </ul>
            </div>

            <Link
              to={isAuthenticated ? "/dashboard" : "/register"}
              className={`btn ${index === plans.length - 1 ? "btn-light" : "btn-outline-primary"}`}
              aria-label={`Get Started with ${plan.name}`}
            >
              Get Started
            </Link>
            <Link to={`/examples/hospital/${plan.key}`} className="plan-example">
              See {plan.name} example
            </Link>
          </article>
        ))}
      </section>

      <section className="page-wrap every-website">
        <h2>With every website, whichever template you choose</h2>
        <ul>
          {everyWebsite.map((name) => (
            <li key={name}><LuCheck aria-hidden="true" /> {name}</li>
          ))}
        </ul>
      </section>

      <section className="page-wrap page-section">
        <div className="part-head"><h2>Compare the templates</h2></div>
        <ComparisonTable />
      </section>

      <ClosingCall />
    </>
  );
}

export default Pricing;
