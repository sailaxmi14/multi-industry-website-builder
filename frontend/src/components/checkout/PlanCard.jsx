import { LuCheck, LuEye, LuMinus } from "react-icons/lu";

import { plans as planTexts } from "../../data/plans";
import { formatPrice } from "../../utils/format";
import TemplateThumbnail from "../templates/TemplateThumbnail";

function PlanCard({
  plan, allFeatures, theme, business, device, fits, onPreview, onSelect
}) {
  const { summary } = planTexts.find(({ name }) => name === plan.name) || {};

  return (
    <article className={`plan-card${fits ? " is-fitting" : ""}`}>
      <div className={`plan-card-picture is-${device}`} aria-hidden="true">
        <TemplateThumbnail
          key={device}
          planName={plan.name}
          business={business}
          theme={theme}
          pageWidth={device === "phone" ? 390 : 1200}
        />
        <span className="plan-card-hover"><LuEye /> Open preview</span>
        {fits && <span className="pill is-teal">Fits your details</span>}
        <button
          type="button"
          className="cover-link"
          tabIndex={-1}
          onClick={onPreview}
        />
      </div>

      <div className="plan-card-body">
        <h2>
          {plan.name}
          {fits && (
            <span className="visually-hidden"> (fits your details)</span>
          )}
        </h2>
        <p className="price">{formatPrice(plan.price)}</p>
        <p className="plan-card-text">{summary}</p>

        <div className="plan-card-actions">
          <button
            type="button"
            className="btn btn-outline-primary"
            aria-label={`Preview ${plan.name}`}
            onClick={onPreview}
          >
            <LuEye aria-hidden="true" /> Preview
          </button>
          <button
            type="button"
            className="btn btn-primary"
            aria-label={`Select ${plan.name}`}
            onClick={onSelect}
          >
            Select
          </button>
        </div>

        <ul className="features">
          {allFeatures.map((feature) => {
            const included = plan.features.includes(feature);

            return (
              <li key={feature} className={included ? "" : "is-missing"}>
                {included
                  ? <LuCheck aria-hidden="true" />
                  : <LuMinus aria-hidden="true" />}
                <span>
                  {feature}
                  {!included && (
                    <span className="visually-hidden"> (not included)</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export default PlanCard;
