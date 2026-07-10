import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function DashboardPage() {
  const navigate = useNavigate();

  function handleSignOut() {
    navigate('/login');
  }

  return (
    <div className="dashboard-page">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <nav className="dashboard-nav" aria-label="Main navigation">
        <Link to="/dashboard" className="dashboard-nav-brand" aria-label="App home">
          MyApp
        </Link>
        <button
          type="button"
          className="btn btn-outline"
          style={{ width: 'auto', padding: '6px 16px', fontSize: '0.875rem' }}
          onClick={handleSignOut}
        >
          Sign out
        </button>
      </nav>

      <main id="main-content" className="dashboard-content">
        <h1 className="dashboard-heading">Dashboard</h1>
        <p className="dashboard-sub">Welcome! You're successfully logged in.</p>

        <div className="cards-grid" role="list" aria-label="Statistics">
          {[
            { label: 'Total Users', value: '1,284' },
            { label: 'Active Sessions', value: '42' },
            { label: 'Revenue', value: '$9,200' },
            { label: 'Open Tickets', value: '7' },
          ].map(({ label, value }) => (
            <article key={label} className="stat-card" role="listitem">
              <p className="stat-card-label">{label}</p>
              <p className="stat-card-value" aria-label={`${label}: ${value}`}>{value}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
