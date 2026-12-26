import { useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

// Same rule as the server: small letters and numbers joined by dashes
const toAddress = (name) =>
  name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");

// Last part of every public page: type a name, see the address, start
function ClosingCall() {
  const { isAuthenticated } = useAuth();
  const [name, setName] = useState("");

  return (
    <section className="page-wrap closing-call">
      <div className="closing-panel">
        <h2>What is your business called?</h2>

        <label className="closing-field">
          <span className="visually-hidden">Your business name</span>
          <input
            type="text"
            maxLength={60}
            autoComplete="organization"
            placeholder="Type your business name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <p className="closing-address" aria-live="polite">
          Your website will open at{" "}
          <span>
            {window.location.host}/site/<b>{toAddress(name) || "your-business"}</b>
          </span>
        </p>

        <Link
          to={isAuthenticated ? "/dashboard" : "/register"}
          className="btn btn-lg btn-light"
        >
          {isAuthenticated ? "Open Dashboard" : "Create Your Website"}
          <LuArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default ClosingCall;
