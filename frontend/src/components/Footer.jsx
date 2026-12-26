import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import Brand from "./Brand";
import examples from "./marketing/examples";

const product = [
  ["/#how-it-works", "How it works"],
  ["/examples", "Examples"],
  ["/pricing", "Pricing"]
];

const visitor = [["/register", "Create an account"], ["/login", "Log in"]];

const member = [
  ["/dashboard", "Dashboard"],
  ["/billing", "Billing"], ["/settings", "Settings"]
];

function Footer() {
  const { isAuthenticated } = useAuth();

  const columns = [
    ["Product", product],
    ["Example websites", examples.map(({ key, name }) =>
      [`/examples/${key}/premium`, name])],
    ["Account", isAuthenticated ? member : visitor]
  ];

  return (
    <footer className="footer">
      <div className="page-wrap">
        <div className="footer-top">
          <div className="footer-intro">
            <Brand onDark />
            <p>
              Websites for hospitals, software companies, estate agents and
              restaurants, made from one form.
            </p>
          </div>

          {columns.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([to, label]) => (
                  <li key={to}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-base">
          <p>Copyright {new Date().getFullYear()} ClickNGo</p>
          <p>
            Payments run in test mode. The example businesses are made up, and
            their photos come from Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

