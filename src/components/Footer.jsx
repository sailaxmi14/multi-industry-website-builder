
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <h5>WebCraft</h5>

        <p className="mb-2">
          Build your professional website with ease.
        </p>

        <p className="mb-0">
          © {new Date().getFullYear()} WebCraft.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
