
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { toast } from "react-toastify";

// const Register = () => {
//   const { register, loading } = useAuth();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (form.password.length < 8) {
//       toast.error("Password must contain at least 8 characters");
//       return;
//     }

//     if (form.password !== form.confirmPassword) {
//       toast.error("Passwords do not match");
//       return;
//     }

//     try {
//       await register({
//         name: form.name,
//         email: form.email,
//         password: form.password,
//       });

//       toast.success("Registration successful. Please login.");
//       navigate("/login");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Registration failed"
//       );
//     }
//   };

//   return (
//     <div className="container">
//       <div className="auth-container">
//         <h2 className="text-center mb-4">Create Account</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Full Name</label>
//             <input
//               className="form-control"
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Email Address</label>
//             <input
//               className="form-control"
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               className="form-control"
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               minLength={8}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Confirm Password</label>
//             <input
//               className="form-control"
//               type="password"
//               name="confirmPassword"
//               value={form.confirmPassword}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="btn btn-primary w-100"
//             disabled={loading}
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         <p className="text-center mt-3">
//           Already have an account? <Link to="/login">Login</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import "../assets/styles/auth.css";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 2) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed. Please try again."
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
            <span className="auth-tagline">BUILD YOUR ONLINE PRESENCE</span>
            <h1>Your business deserves a beautiful website.</h1>
            <p>
              Create a professional website for your business without writing
              a single line of code.
            </p>

            <div className="auth-benefits">
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Four professional website themes
              </div>
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Easy customization
              </div>
              <div>
                <i className="bi bi-check-circle-fill"></i>
                Publish with your unique link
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

            <span className="auth-welcome">GET STARTED</span>
            <h2>Create your account</h2>
            <p className="auth-subtitle">
              Enter your details to get started with WebCraft.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="auth-field">
                <label htmlFor="name">Full Name</label>
                <div className="auth-input-wrapper">
                  <i className="bi bi-person"></i>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="email">Email Address</label>
                <div className="auth-input-wrapper">
                  <i className="bi bi-envelope"></i>
                  <input
                    id="email"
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
                <label htmlFor="password">Password</label>
                <div className="auth-input-wrapper">
                  <i className="bi bi-lock"></i>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="At least 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="auth-input-wrapper">
                  <i className="bi bi-shield-lock"></i>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                  >
                    <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-button"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <i className="bi bi-arrow-right"></i>}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?
              <Link to="/login"> Sign in</Link>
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

export default Register;
