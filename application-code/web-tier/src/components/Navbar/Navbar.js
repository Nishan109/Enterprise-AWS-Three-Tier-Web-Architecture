import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ apiHealthy, checkingHealth }) => {
  const location = useLocation();

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">☁️</div>
          <div className="brand-text">
            <span className="brand-name">AWS Three-Tier</span>
            <span className="brand-tag">Enterprise Portal</span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="navbar-links">
          <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
            <span className="nav-icon">📊</span>
            <span>Dashboard</span>
          </Link>
          <Link to="/db" className={`nav-item ${location.pathname === '/db' ? 'active' : ''}`}>
            <span className="nav-icon">🗄️</span>
            <span>Transaction DB</span>
          </Link>
        </nav>

        {/* Right Info Badges */}
        <div className="navbar-actions">
          <div className="region-badge">
            <span className="aws-icon">⚡</span>
            <span>us-east-1</span>
          </div>
          <div className={`health-pill ${apiHealthy ? 'healthy' : checkingHealth ? 'checking' : 'unhealthy'}`}>
            <span className="pill-dot"></span>
            <span>{checkingHealth ? 'Connecting...' : apiHealthy ? 'All Systems Operational' : 'API Down'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
