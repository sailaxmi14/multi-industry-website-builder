// import React from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Navbar = () => {
//   const { user, isAuthenticated, logout } = useAuth();
//   const navigate = useNavigate();

//   const loggedIn = isAuthenticated || Boolean(user);

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const closeMobileMenu = () => {
//     const menu = document.getElementById("mainNavbar");
//     if (menu?.classList.contains("show")) {
//       window.bootstrap?.Collapse.getOrCreateInstance(menu).hide();
//     }
//   };

//   const navLinkClass = ({ isActive }) =>
//     `nav-link webcraft-nav-link ${isActive ? "active" : ""}`;

//   return (
//     <nav className="navbar navbar-expand-lg webcraft-navbar sticky-top">
//       <div className="container">
//         <Link
//           className="navbar-brand webcraft-brand"
//           to="/"
//           onClick={closeMobileMenu}
//         >
//           <span className="brand-icon">W</span>
//           <span>WebCraft</span>
//           <span className="brand-dot">.</span>
//         </Link>

//         <button
//           className="navbar-toggler webcraft-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#mainNavbar"
//           aria-controls="mainNavbar"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="mainNavbar">
//           <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
//             <li className="nav-item">
//               <NavLink
//                 to="/"
//                 end
//                 className={navLinkClass}
//                 onClick={closeMobileMenu}
//               >
//                 Home
//               </NavLink>
//             </li>

//             {loggedIn && (
//               <>
//                 <li className="nav-item">
//                   <NavLink
//                     to="/dashboard"
//                     className={navLinkClass}
//                     onClick={closeMobileMenu}
//                   >
//                     Dashboard
//                   </NavLink>
//                 </li>

//                 <li className="nav-item">
//                   <NavLink
//                     to="/business-form"
//                     className={navLinkClass}
//                     onClick={closeMobileMenu}
//                   >
//                     Build Website
//                   </NavLink>
//                 </li>

//                 <li className="nav-item">
//                   <NavLink
//                     to="/templates"
//                     className={navLinkClass}
//                     onClick={closeMobileMenu}
//                   >
//                     Templates
//                   </NavLink>
//                 </li>

//                 <li className="nav-item">
//                   <span className="navbar-user">
//                     <span className="user-avatar">
//                       {(user?.name || "U").charAt(0).toUpperCase()}
//                     </span>
//                     <span className="user-name">
//                       {user?.name || "User"}
//                     </span>
//                   </span>
//                 </li>

//                 <li className="nav-item">
//                   <button
//                     type="button"
//                     className="btn navbar-logout-btn"
//                     onClick={() => {
//                       closeMobileMenu();
//                       handleLogout();
//                     }}
//                   >
//                     Logout
//                   </button>
//                 </li>
//               </>
//             )}

//             {!loggedIn && (
//               <>
//                 <li className="nav-item">
//                   <NavLink
//                     to="/login"
//                     className={navLinkClass}
//                     onClick={closeMobileMenu}
//                   >
//                     Login
//                   </NavLink>
//                 </li>

//                 <li className="nav-item ms-lg-2">
//                   <Link
//                     to="/register"
//                     className="btn navbar-start-btn"
//                     onClick={closeMobileMenu}
//                   >
//                     Get Started <span aria-hidden="true">→</span>
//                   </Link>
//                 </li>
//               </>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = Boolean(user);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  const navClass = ({ isActive }) =>
    `wc-nav-link ${isActive ? "active" : ""}`;

  return (
    <nav className="wc-navbar">
      <div className="wc-navbar-container">

        {/* Brand */}
        <Link to="/" className="wc-brand" onClick={closeMenu}>
          <span className="wc-brand-icon">
            <i className="bi bi-grid-1x2-fill"></i>
          </span>
          <span>
            Web<span className="wc-brand-highlight">Craft</span>
            <small>WEBSITE BUILDER</small>
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="wc-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>

        {/* Navigation */}
        <div className={`wc-navbar-menu ${menuOpen ? "show" : ""}`}>

          <div className="wc-nav-links">
            <NavLink to="/" end className={navClass} onClick={closeMenu}>
              Home
            </NavLink>

            {isLoggedIn && (
              <>
                <NavLink
                  to="/dashboard"
                  className={navClass}
                  onClick={closeMenu}
                >
                  Dashboard
                </NavLink>

                <NavLink
                  to="/business-form"
                  className={navClass}
                  onClick={closeMenu}
                >
                  My Business
                </NavLink>

                <NavLink
                  to="/templates"
                  className={navClass}
                  onClick={closeMenu}
                >
                  Templates
                </NavLink>
              </>
            )}
          </div>

          <div className="wc-nav-actions">
            {isLoggedIn ? (
              <>
                <div className="wc-user-info">
                  <span className="wc-user-avatar">
                    <i className="bi bi-person-fill"></i>
                  </span>
                  <span className="wc-user-name">
                    {user?.name || user?.username || "User"}
                  </span>
                </div>

                <button
                  className="wc-logout-button"
                  onClick={handleLogout}
                  type="button"
                >
                  <i className="bi bi-box-arrow-right"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="wc-login-button"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="wc-start-button"
                  onClick={closeMenu}
                >
                  Get Started
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
