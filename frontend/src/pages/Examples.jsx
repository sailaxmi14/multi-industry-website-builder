import { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { Link, useSearchParams } from "react-router-dom";

import ClosingCall from "../components/marketing/ClosingCall";
import examples from "../components/marketing/examples";
import IndustryTabs from "../components/marketing/IndustryTabs";
import PanningPreview from "../components/marketing/PanningPreview";
import useInView from "../components/marketing/useInView";
import usePageTitle from "../hooks/usePageTitle";
import { plans } from "../data/plans";
import { formatPrice } from "../utils/format";

import "../assets/styles/marketing/examples.css";

// One template as a live picture. Pointing at it scrolls through the page.
function ExampleCard({ example, plan }) {
  const [ref, seen] = useInView("300px");
  const [pointed, setPointed] = useState(false);

  return (
    <article
      ref={ref}
      className={`example-card${pointed ? " is-pointed" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPointed(true);
      }}
      onPointerLeave={() => setPointed(false)}
    >
      <div className="example-picture">
        {seen && (
          <PanningPreview
            example={example}
            planName={plan.name}
            section={pointed ? "end" : "home"}
          />
        )}
      </div>
      <div className="example-text">
        <h2>{plan.name}</h2>
        <span className="example-price">{formatPrice(plan.price)}</span>
        <p>{plan.summary}</p>
        <Link
          to={`/examples/${example.key}/${plan.key}`}
          className="example-open"
          aria-label={`Open Example: ${example.name}, ${plan.name}`}
        >
          Open Example <LuArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function Examples() {
  const [params, setParams] = useSearchParams();
  const example =
    examples.find(({ key }) => key === params.get("industry")) || examples[0];

  usePageTitle("Examples");

  return (
    <>
      <section className="page-wrap public-head">
        <h1>Four businesses, sixteen websites</h1>
        <p>
          These are the real templates, filled with details we made up. Open
          one and use it as a customer would.
        </p>
      </section>

      <div className="examples-switch">
        <div className="page-wrap">
          <IndustryTabs
            value={example.key}
            onChange={(key) => setParams({ industry: key }, {
              replace: true, preventScrollReset: true
            })}
            panel="example-list"
          />
        </div>
      </div>

      <section
        className="page-wrap example-grid"
        id="example-list"
        role="tabpanel"
        aria-label={`${example.name}, ${example.label}`}
      >
        {plans.map((plan) => (
          <ExampleCard
            key={`${example.key}-${plan.key}`}
            example={example}
            plan={plan}
          />
        ))}
      </section>

      <ClosingCall />
    </>
  );
}

export default Examples;
