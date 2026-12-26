import { LuArrowLeft, LuChevronDown } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { plans } from "../../data/plans";
import { formatPrice } from "../../utils/format";
import examples from "./examples";

// Bar that floats over an example website: switch business or template, or
// start your own
function ExampleDock({ example, plan }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="example-dock" aria-label="About this example">
      <Link
        to={`/examples?industry=${example.key}`}
        className="dock-back"
        aria-label="Back to all examples"
      >
        <LuArrowLeft />
      </Link>

      <label className="dock-business">
        <img src={example.logo} alt="" width="32" height="32" />
        <span className="dock-note">Made-up example</span>
        <span className="visually-hidden">Example business</span>
        <select
          value={example.key}
          onChange={(event) =>
            navigate(`/examples/${event.target.value}/${plan.key}`, {
              replace: true
            })}
        >
          {examples.map(({ key, name }) => (
            <option key={key} value={key}>{name}</option>
          ))}
        </select>
        <LuChevronDown aria-hidden="true" />
      </label>

      <nav className="dock-tiers" aria-label="Templates">
        {plans.map((item) => (
          <Link
            key={item.key}
            to={`/examples/${example.key}/${item.key}`}
            replace
            aria-current={item.key === plan.key ? "page" : undefined}
          >
            {item.name} <small>{formatPrice(item.price)}</small>
          </Link>
        ))}
      </nav>

      <Link
        to={isAuthenticated ? "/dashboard" : "/register"}
        className="btn btn-primary"
      >
        Create Yours
      </Link>
    </aside>
  );
}

export default ExampleDock;
