import { useEffect, useState } from "react";
import { LuArrowRight, LuMenu, LuX } from "react-icons/lu";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import Brand from "./Brand";
import examples from "./marketing/examples";

const links = [
  ["/examples", "Examples"],
  ["/pricing", "Pricing"]
];

function Actions({ onNavigate }) {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <Link className="btn btn-primary" to="/dashboard" onClick={onNavigate}>
        My Dashboard
      </Link>
    );
  }

  return (
    <>
      <Link className="btn btn-quiet" to="/login" onClick={onNavigate}>
        Log In
      </Link>
      <Link className="btn btn-primary" to="/register" onClick={onNavigate}>
        Create Your Website
      </Link>
    </>
  );
}

// Phone menu: covers the page below the top bar
function PhoneMenu({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    // Turning a tablet can bring back the wide menu
    const wide = window.matchMedia("(min-width: 880px)");

    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", handleKeyDown);
    wide.addEventListener("change", onClose);

    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", handleKeyDown);
      wide.removeEventListener("change", onClose);
    };
  }, [onClose]);

  return (
    <nav className="phone-menu" id="phone-menu" aria-label="Main">
      <div className="phone-menu-links">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={onClose}>
            {label} <LuArrowRight aria-hidden="true" />
          </NavLink>
        ))}
      </div>

      <p>Live examples</p>
      <div className="phone-menu-examples">
        {examples.map(({ key, logo, name, label }) => (
          <Link key={key} to={`/examples/${key}/premium`} onClick={onClose}>
            <img src={logo} alt="" width="36" height="36" />
            <span><strong>{name}</strong>{label}</span>
          </Link>
        ))}
      </div>

      <div className="phone-menu-actions">
        <Actions onNavigate={onClose} />
      </div>
    </nav>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keep the same function between renders for the phone menu's listeners
  const [close] = useState(() => () => setOpen(false));

  return (
    <header className={`top-nav${scrolled || open ? " is-raised" : ""}`}>
      <div className="page-wrap top-nav-row">
        <Brand onClick={close} />

        <nav className="top-nav-links" aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>

        <div className="top-nav-actions"><Actions /></div>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="phone-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <LuX /> : <LuMenu />}
        </button>
      </div>

      {open && <PhoneMenu onClose={close} />}
    </header>
  );
}

export default Navbar;
