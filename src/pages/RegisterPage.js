import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';

function UserIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

function getPasswordStrength(password) {
  if (!password) return { score: 0, label: '' };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const classes = ['', 'weak', 'fair', 'good', 'strong'];
  return { score, label: labels[score], className: classes[score] };
}

function validate(fields) {
  const errors = {};
  if (!fields.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.password) {
    errors.password = 'Password is required.';
  } else if (fields.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }
  if (!fields.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (fields.password !== fields.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!fields.agreeTerms) {
    errors.agreeTerms = 'You must accept the terms and conditions.';
  }
  return errors;
}

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = getPasswordStrength(form.password);

  function handleChange(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      document.getElementById(Object.keys(validationErrors)[0])?.focus();
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  }

  return (
    <main className="auth-page">
      <a href="#register-form" className="skip-link">Skip to registration form</a>

      <div className="auth-card">
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Join us today — it's free</p>

        {success && (
          <div className="alert alert-success" role="status" aria-live="polite">
            Account created! Redirecting to login…
          </div>
        )}

        <form id="register-form" onSubmit={handleSubmit} noValidate aria-label="Registration form">
          <FormInput
            id="fullName"
            label="Full name"
            type="text"
            value={form.fullName}
            onChange={handleChange('fullName')}
            error={errors.fullName}
            autoComplete="name"
            placeholder="Jane Doe"
            required
            icon={UserIcon}
          />
          <FormInput
            id="email"
            label="Email address"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
            autoComplete="email"
            placeholder="you@example.com"
            required
            icon={MailIcon}
          />
          <FormInput
            id="password"
            label="Password"
            type="password"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
            autoComplete="new-password"
            placeholder="Min 8 characters"
            required
            icon={LockIcon}
          />

          {/* Password strength indicator */}
          {form.password && (
            <div className="password-strength" aria-live="polite" aria-label={`Password strength: ${strength.label}`}>
              <div className="strength-bar" aria-hidden="true">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`strength-segment${strength.score >= i ? ` active ${strength.className}` : ''}`}
                  />
                ))}
              </div>
              <span className="strength-label">{strength.label && `Strength: ${strength.label}`}</span>
            </div>
          )}

          <FormInput
            id="confirmPassword"
            label="Confirm password"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
            autoComplete="new-password"
            placeholder="Repeat your password"
            required
            icon={LockIcon}
          />

          <div className="form-group">
            <div className="checkbox-group">
              <input
                id="agreeTerms"
                type="checkbox"
                className="checkbox-input"
                checked={form.agreeTerms}
                onChange={handleChange('agreeTerms')}
                aria-required="true"
                aria-invalid={errors.agreeTerms ? 'true' : undefined}
                aria-describedby={errors.agreeTerms ? 'agreeTerms-error' : undefined}
              />
              <label htmlFor="agreeTerms" className="checkbox-label">
                I agree to the{' '}
                <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
                {' '}and{' '}
                <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              </label>
            </div>
            {errors.agreeTerms && (
              <p id="agreeTerms-error" className="field-error" role="alert">
                {errors.agreeTerms}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} aria-busy={loading}>
            {loading ? (
              <><span className="spinner" aria-hidden="true" /><span>Creating account…</span></>
            ) : 'Create account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </main>
  );
}

export default RegisterPage;
