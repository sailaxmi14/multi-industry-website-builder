import { useState } from "react";
import { LuCircle, LuCircleCheck } from "react-icons/lu";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import AuthField from "../components/marketing/AuthField";
import AuthLayout from "../components/marketing/AuthLayout";
import PasswordField from "../components/ui/PasswordField";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";

const MIN_LENGTH = 8;

// A rule under a password field that ticks itself while typing
function Check({ done, children }) {
  return (
    <span className={`auth-check${done ? " is-done" : ""}`}>
      {done ? <LuCircleCheck aria-hidden="true" /> : <LuCircle aria-hidden="true" />}
      {children}
    </span>
  );
}

function Register() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  usePageTitle("Create your account");

  const { name, email, password, confirmPassword } = form;
  const change = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password.length < MIN_LENGTH) {
      setError("Use at least 8 characters for the password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The two passwords do not match.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await register({ name, email, password });

      toast.success("Account created. Please log in.");
      navigate("/login");
    } catch (err) {
      const response = err.response?.data;

      setError(
        response?.errors?.[0]?.message ||
        response?.message ||
        "Could not reach the server. Please try again in a moment."
      );
      setSubmitting(false);
    }
  };

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <AuthLayout
      title="Create your account"
      text="Then add your business details and publish your website."
      error={error}
      caption="One of our example websites. Yours is made from your own details."
    >
      <form onSubmit={handleSubmit}>
        <AuthField
          label="Full name"
          autoComplete="name"
          value={name}
          onChange={change("name")}
        />

        <AuthField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={change("email")}
        />

        <PasswordField
          label="Password"
          required
          autoComplete="new-password"
          value={password}
          onChange={change("password")}
        >
          <Check done={password.length >= MIN_LENGTH}>
            At least 8 characters
          </Check>
        </PasswordField>

        <PasswordField
          label="Confirm password"
          required
          autoComplete="new-password"
          value={confirmPassword}
          onChange={change("confirmPassword")}
        >
          <Check done={Boolean(password) && password === confirmPassword}>
            Both passwords match
          </Check>
        </PasswordField>

        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={submitting}
        >
          {submitting ? "Creating account…" : "Sign Up"}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
