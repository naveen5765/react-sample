import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormInput from '../components/FormInput';

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Email address is required.');
      document.getElementById('email')?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      document.getElementById('email')?.focus();
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <main className="auth-page">
      <a href="#forgot-form" className="skip-link">Skip to password reset form</a>

      <div className="auth-card">
        <h1 className="auth-title">Reset password</h1>
        <p className="auth-subtitle">
          Enter your email and we'll send you a reset link
        </p>

        {submitted ? (
          <div className="alert alert-success" role="status" aria-live="polite" aria-atomic="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="alert-icon">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Check your inbox — we sent a reset link to <strong>{email}</strong>.</span>
          </div>
        ) : (
          <form id="forgot-form" onSubmit={handleSubmit} noValidate aria-label="Password reset form">
            <FormInput
              id="email"
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              error={error}
              autoComplete="email"
              placeholder="you@example.com"
              required
              icon={MailIcon}
            />
            <button type="submit" className="btn btn-primary" disabled={loading} aria-busy={loading}>
              {loading ? (
                <><span className="spinner" aria-hidden="true" /><span>Sending…</span></>
              ) : 'Send reset link'}
            </button>
          </form>
        )}

        <div className="auth-footer" style={{ marginTop: 24 }}>
          <p><Link to="/login">← Back to sign in</Link></p>
        </div>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;
