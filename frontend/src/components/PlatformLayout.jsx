import { Outlet, useLocation } from "react-router-dom";

import Footer from "./Footer";
import Navbar from "./Navbar";

import "../assets/styles/marketing.css";

// The sign up and log in pages fill the whole screen
const fullScreen = ["/login", "/register"];

// Frame of the public pages. Children replace the current route when a page
// outside this layout needs the same menu and footer.
function PlatformLayout({ children }) {
  const { pathname } = useLocation();
  const page = children ?? <Outlet />;

  if (fullScreen.includes(pathname.replace(/\/+$/, ""))) {
    return <main>{page}</main>;
  }

  return (
    <div className="platform">
      <a className="skip-link" href="#content">Skip to content</a>
      <Navbar />
      <main id="content" className="platform-main" tabIndex={-1}>{page}</main>
      <Footer />
    </div>
  );
}

export default PlatformLayout;
