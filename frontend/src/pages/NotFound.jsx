import { Link, useLocation } from "react-router-dom";

import usePageTitle from "../hooks/usePageTitle";
import { BrowserFrame } from "../components/ui/DeviceFrame";

import "../assets/styles/marketing/not-found.css";

function NotFound() {
  const { pathname } = useLocation();

  usePageTitle("Page not found");

  return (
    <section className="page-wrap lost">
      <BrowserFrame address={window.location.host + pathname}>
        <div className="lost-page">
          <div className="lost-blocks" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
          <h1>Page not found</h1>
          <p>
            Nothing has been built at this address. Check the link for a
            missing letter, or start from one of these pages.
          </p>
          <div>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
            <Link to="/examples" className="btn btn-outline-primary">
              See Examples
            </Link>
          </div>
        </div>
      </BrowserFrame>
    </section>
  );
}

export default NotFound;
