import { LuArrowRight } from "react-icons/lu";
import { Link } from "react-router-dom";

import { plans } from "../../data/plans";
import { formatPrice } from "../../utils/format";

// Prices as four growing pages. Each block is one line of the comparison
// table, so the height of a stack is what the template includes.
function PlanStack() {
  return (
    <section className="page-wrap page-section">
      <div className="part-head is-split">
        <h2>Pay once for the page you need</h2>
        <p>
          One price per website. The coloured blocks are what each template
          adds to the one before it.
        </p>
      </div>

      <ol className="plan-stacks">
        {plans.map((plan, tier) => (
          <li key={plan.name}>
            <div className="plan-stack">
              {plans.slice(0, tier + 1).map((step, from) =>
                step.adds.map((name) => (
                  <span key={name} className={from === tier ? "is-new" : ""}>
                    {name}
                  </span>
                ))
              )}
            </div>
            <h3>{plan.name}</h3>
            <p className="stack-price">{formatPrice(plan.price)}</p>
          </li>
        ))}
      </ol>

      <p className="plan-stacks-end">
        <Link to="/pricing" className="btn btn-outline-primary btn-lg">
          Compare All Plans <LuArrowRight aria-hidden="true" />
        </Link>
        <span>Payments run in test mode. No real money is charged.</span>
      </p>
    </section>
  );
}

export default PlanStack;
