import { useState } from "react";
import { LuArrowUpRight, LuCheck } from "react-icons/lu";
import { Link } from "react-router-dom";

import { plans } from "../../data/plans";
import { formatPrice } from "../../utils/format";
import { BrowserFrame } from "../ui/DeviceFrame";
import examples, { siteAddress } from "./examples";
import IndustryTabs from "./IndustryTabs";
import PanningPreview from "./PanningPreview";
import useInView from "./useInView";

import "../../assets/styles/marketing/showcase.css";

// Parts of the page in order, with the first tier that has them (1 = Basic)
const sections = [
  ["home", "Opening", 1], ["about", "About", 1], ["services", "Services", 1],
  ["stats", "Numbers", 2], ["founder", "Founder", 2],
  ["portfolio", "Projects", 3], ["gallery", "Gallery", 3],
  ["reviews", "Reviews", 3], ["contact", "Contact", 1]
];

// What the preview shows first for each tier: the part that is new in it
const firstView = ["home", "founder", "portfolio", "home"];

function TierShowcase() {
  const [industry, setIndustry] = useState("real-estate");
  const [tier, setTier] = useState(2);
  const [section, setSection] = useState(firstView[2]);
  const [ref, seen] = useInView();

  const plan = plans[tier];
  const example = examples.find(({ key }) => key === industry);

  const chooseTier = (index) => {
    setTier(index);
    setSection(firstView[index]);
  };

  return (
    <section className="showcase" ref={ref}>
      <div className="page-wrap">
        <div className="part-head is-split">
          <h2>One form, four designs</h2>
          <p>
            Each template adds more sections to the same page. Choose a
            business and a template to see what changes.
          </p>
        </div>

        <IndustryTabs
          value={industry}
          onChange={setIndustry}
          panel="showcase-page"
        />

        <div className="showcase-body">
          <div className="tier-list" role="group" aria-label="Templates">
            {plans.map((item, index) => (
              <button
                key={item.name}
                type="button"
                className="tier-option"
                aria-pressed={index === tier}
                onClick={() => chooseTier(index)}
              >
                <strong>{item.name}</strong>
                <span className="tier-price">{formatPrice(item.price)}</span>
                <span className="tier-more">
                  <span>
                    {index > 0 && <em>Everything in {plans[index - 1].name}, and</em>}
                    {item.adds.map((name) => (
                      <span key={name}><LuCheck aria-hidden="true" /> {name}</span>
                    ))}
                  </span>
                </span>
              </button>
            ))}

            <Link
              to={`/examples/${industry}/${plan.key}`}
              className="btn btn-light btn-lg"
            >
              Open {plan.name} Example <LuArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div
            className="showcase-view"
            id="showcase-page"
            role="tabpanel"
            aria-label={`${example.name}, ${plan.name} template`}
          >
            <BrowserFrame address={siteAddress(example.slug)}>
              {seen
                ? (
                  <PanningPreview
                    key={`${industry}-${tier}`}
                    example={example}
                    planName={plan.name}
                    section={section}
                    className="showcase-page"
                  />
                )
                : <div className="showcase-page" />}
            </BrowserFrame>

            <div
              className="showcase-tools"
              role="group"
              aria-label="Move the preview to"
            >
              {sections
                .filter(([, , from]) => from <= tier + 1)
                .map(([id, label, from]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === section}
                    onClick={() => setSection(id)}
                  >
                    {label}
                    {from === tier + 1 && tier > 0 && <small>New</small>}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TierShowcase;
