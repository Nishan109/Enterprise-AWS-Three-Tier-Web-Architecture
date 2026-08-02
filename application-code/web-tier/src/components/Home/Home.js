import React, { Component } from 'react';
import architecture from '../../assets/3TierArch.png';
import './Home.css';

class Home extends Component {
  render() {
    const { apiHealthy, checkingHealth } = this.props;

    return (
      <div className="home-container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-badge">☁️ AWS Enterprise Architecture</div>
          <h1 className="hero-title">
            Three-Tier <span className="gradient-text">Cloud Infrastructure</span>
          </h1>
          <p className="hero-subtitle">
            A production-grade, fault-tolerant web application deployed across multiple Availability Zones in <strong style={{color: '#f1f5f9'}}>us-east-1</strong> — featuring strict security group isolation, dual load balancing, and Amazon RDS MySQL.
          </p>
        </section>

        {/* Real-time Metric Cards Bar */}
        <section className="metrics-section">
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🖥️</span>
                <span className="metric-tag tag-green">Healthy</span>
              </div>
              <div className="metric-value">4 EC2 Nodes</div>
              <div className="metric-label">2 Web Tier + 2 App Tier</div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">⚖️</span>
                <span className="metric-tag tag-blue">Active</span>
              </div>
              <div className="metric-value">2 ALBs</div>
              <div className="metric-label">Internet & Internal Balancers</div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🗄️</span>
                <span className="metric-tag tag-purple">MySQL 8.4</span>
              </div>
              <div className="metric-value">Amazon RDS</div>
              <div className="metric-label">Private Subnet + Encrypted KMS</div>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🛡️</span>
                <span className="metric-tag tag-orange">Enforced</span>
              </div>
              <div className="metric-value">6 Subnets</div>
              <div className="metric-label">VPC Isolated Security Chain</div>
            </div>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="arch-section">
          <div className="section-header-bar">
            <h2 className="section-title">System Architecture & Topology</h2>
            <span className="section-badge">Multi-AZ (us-east-1a / us-east-1b)</span>
          </div>
          <div className="arch-card">
            <img src={architecture} alt="AWS 3-Tier Web Architecture Diagram" className="arch-image" />
          </div>
        </section>

        {/* Tier Details Cards */}
        <section className="tiers-section">
          <div className="section-header-bar">
            <h2 className="section-title">Tier Specifications</h2>
          </div>
          <div className="tier-cards">
            <div className="tier-card" style={{ "--delay": "0.1s" }}>
              <div className="tier-card-header">
                <div className="tier-icon">🌐</div>
                <span className="tier-badge-pill">Public Tier</span>
              </div>
              <h3 className="tier-name">Web Tier</h3>
              <p className="tier-desc">
                React single-page application built into static bundles, served via Nginx reverse proxy on EC2 in public subnets (`10.0.1.0/24`, `10.0.2.0/24`). Fronted by Internet-Facing Application Load Balancer.
              </p>
              <div className="tier-tags">
                <span className="tag">React 18</span>
                <span className="tag">Nginx 1.30</span>
                <span className="tag">External ALB</span>
                <span className="tag">Port 80</span>
              </div>
            </div>

            <div className="tier-card" style={{ "--delay": "0.2s" }}>
              <div className="tier-card-header">
                <div className="tier-icon">⚙️</div>
                <span className="tier-badge-pill">Private Tier</span>
              </div>
              <h3 className="tier-name">App Tier</h3>
              <p className="tier-desc">
                Node.js / Express REST API running via PM2 process manager on EC2 in private subnets (`10.0.3.0/24`, `10.0.4.0/24`). Traffic routed exclusively via Internal ALB on port `4000`.
              </p>
              <div className="tier-tags">
                <span className="tag">Node.js 16</span>
                <span className="tag">Express API</span>
                <span className="tag">PM2</span>
                <span className="tag">Internal ALB</span>
              </div>
            </div>

            <div className="tier-card" style={{ "--delay": "0.3s" }}>
              <div className="tier-card-header">
                <div className="tier-icon">🗄️</div>
                <span className="tier-badge-pill">Isolated Tier</span>
              </div>
              <h3 className="tier-name">Database Tier</h3>
              <p className="tier-desc">
                Amazon RDS MySQL 8.4 engine deployed in private DB subnets (`10.0.5.0/24`, `10.0.6.0/24`). Strictly accepts inbound traffic on port `3306` only from App Tier security group (`privateinstances-sg`).
              </p>
              <div className="tier-tags">
                <span className="tag">MySQL 8.4</span>
                <span className="tag">Amazon RDS</span>
                <span className="tag">KMS Encrypted</span>
                <span className="tag">Port 3306</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <p>Designed & Deployed by <span className="gradient-text">Nishan Singh</span> · AWS Three-Tier Web Architecture Project</p>
        </footer>
      </div>
    );
  }
}

export default Home;