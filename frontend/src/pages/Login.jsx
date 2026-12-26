import { useState } from "react";
import { Link, Navigate } from "react-router-dom";

import AuthField from "../components/marketing/AuthField";
import AuthLayout from "../components/marketing/AuthLayout";
import PasswordField from "../components/ui/PasswordField";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  usePageTitle("Log in");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({ email, password });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not reach the server. Please try again in a moment."
      );
      setSubmitting(false);
    }
  };

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <AuthLayout
      title="Log in"
      text="Open your dashboard to manage your websites."
      error={error}
      caption="One of our example websites. Choose a tab to see another."
    >
      <form onSubmit={handleSubmit}>
        <AuthField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <PasswordField
          label="Password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={submitting}
        >
          {submitting ? "Logging in…" : "Log In"}
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
