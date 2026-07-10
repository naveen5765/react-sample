import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";

function MailIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LockIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

function validate(email, password) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  return errors;
}

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate(form.email, form.password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (
            form.email === "test@example.com" &&
            form.password === "Password1"
          ) {
            resolve();
          } else {
            reject(
              new Error(
                "Invalid email or password. Try test@example.com / Password1",
              ),
            );
          }
        }, 1200);
      });
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* FIX: Skip link restored for keyboard users */}
      <a href="#login-form" className="skip-link">
        Skip to login form
      </a>

      <div className="auth-card">
        {/* FIX 1 — image-alt: decorative logo uses alt="" so screen readers skip it */}
        <div className="auth-logo" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>

        <h1 className="auth-title">Welcome back</h1>

        {/* FIX 2 — color-contrast: changed from #bbbbbb (1.91:1) to #6b7280 (4.6:1) */}
        <p className="auth-subtitle">Sign in to your account to continue</p>

        {/* Server-level error alert */}
        {serverError && (
          <div
            className="alert alert-error"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
          >
            <svg
              className="alert-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{serverError}</span>
          </div>
        )}

        <form
          id="login-form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Login form"
        >
          <FormInput
            id="email"
            label="Email address"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            error={errors.email}
            autoComplete="email"
            placeholder="you@example.com"
            required
            icon={MailIcon}
          />

          {/* FIX 3 — button-name: FormInput component has aria-label on the password toggle */}
          <FormInput
            id="password"
            label="Password"
            type="password"
            value={form.password}
            onChange={handleChange("password")}
            error={errors.password}
            autoComplete="current-password"
            placeholder="••••••••"
            required
            icon={LockIcon}
          />

          <div className="auth-links-row">
            <div className="checkbox-group" style={{ marginBottom: 0 }}>
              <input
                id="remember-me"
                type="checkbox"
                className="checkbox-input"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="remember-me" className="checkbox-label">
                Remember me
              </label>
            </div>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                <span>Signing in…</span>
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div className="divider" aria-hidden="true">
          or
        </div>

        <Link to="/register" className="btn btn-outline">
          Create an account
        </Link>

        <div className="auth-footer">
          <p>
            Demo credentials: <strong>test@example.com</strong> /{" "}
            <strong>Password1</strong>
          </p>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
