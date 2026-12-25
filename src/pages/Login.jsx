
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { toast } from "react-toastify";

// const Login = () => {
//   const { login, loading } = useAuth();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await login({ email, password });

//       toast.success("Login successful!");
//       navigate("/dashboard");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Invalid email or password"
//       );
//     }
//   };

//   return (
//     <div className="container">
//       <div className="auth-container">
//         <h2 className="text-center mb-4">Login</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Email Address</label>
//             <input
//               type="email"
//               className="form-control"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="btn btn-primary w-100"
//             disabled={loading}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center mt-3">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import "../assets/styles/auth.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await login({
        email: formData.email.trim(),
        password: formData.password,
      });

      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-left">
          <div className="auth-brand">
            <span className="auth-brand-icon">
              <i className="bi bi-grid-1x2-fill"></i>
            </span>
            <span>Web<span>Craft</span></span>
          </div>

          <div className="auth-left-content">
            <span className="auth-tagline">WELCOME BACK</span>

            <h1>Build, manage and grow your business online.</h1>

            <p>
              Sign in to continue creating and managing your professional
              business website.
            </p>

            <div className="auth-benefits">
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Manage your business details
              </div>

              <div>
                <i className="bi bi-check-circle-fill"></i>
                Customize professional templates
              </div>

              <div>
                <i className="bi bi-check-circle-fill"></i>
                Access your published website
              </div>
            </div>
          </div>

          <div className="auth-left-footer">
            © 2026 WebCraft. All rights reserved.
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">

            <div className="auth-mobile-logo">
              <i className="bi bi-grid-1x2-fill"></i> WebCraft
            </div>

            <span className="auth-welcome">WELCOME BACK</span>

            <h2>Sign in to your account</h2>

            <p className="auth-subtitle">
              Enter your details to access your dashboard.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="auth-field">
                <label htmlFor="loginEmail">Email Address</label>

                <div className="auth-input-wrapper">
                  <i className="bi bi-envelope"></i>

                  <input
                    id="loginEmail"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="loginPassword">Password</label>

                <div className="auth-input-wrapper">
                  <i className="bi bi-lock"></i>

                  <input
                    id="loginPassword"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    <i
                      className={`bi ${
                        showPassword ? "bi-eye-slash" : "bi-eye"
                      }`}
                    ></i>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-button"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
                {!loading && <i className="bi bi-arrow-right"></i>}
              </button>

            </form>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>

            <p className="auth-security">
              <i className="bi bi-shield-check"></i>
              Your account information is handled securely.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
