import React, { useState, useEffect } from 'react';
import './App.css';

const RoboticStockLanding = () => {
  const [glitchText, setGlitchText] = useState('PREDICT');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="robotic-landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="grid-overlay"></div>
        <nav className="navbar">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">STOCK<span className="accent">AI</span></span>
          </div>
          <ul className="nav-links">
            <li><a href="#features">FEATURES</a></li>
            <li><a href="#how-it-works">HOW IT WORKS</a></li>
            <li><a href="#pricing">PRICING</a></li>
            <li><button className="nav-cta">GET STARTED</button></li>
          </ul>
        </nav>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            AI-POWERED PREDICTIONS
          </div>
          <h1 className="hero-title">
            <span className="glitch" data-text={glitchText}>{glitchText}</span>
            <br />
            THE MARKET
            <br />
            <span className="gradient-text">BEFORE IT MOVES</span>
          </h1>
          <p className="hero-subtitle">
            Advanced neural networks analyze millions of data points in real-time
            to give you the edge in stock trading.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">
              <span>START PREDICTING</span>
              <div className="btn-glow"></div>
            </button>
            <button className="btn-secondary">
              <span>WATCH DEMO</span>
              <span className="play-icon">▶</span>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">98.7%</div>
              <div className="stat-label">ACCURACY</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">10M+</div>
              <div className="stat-label">PREDICTIONS</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value">50K+</div>
              <div className="stat-label">ACTIVE TRADERS</div>
            </div>
          </div>
        </div>

        {/* Animated Robot Eye */}
        <div className="robot-eye" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <div className="eye-outer">
            <div className="eye-inner">
              <div className="eye-pupil"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-header">
          <span className="section-tag">CAPABILITIES</span>
          <h2>NEXT-GEN FEATURES</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Neural Engine</h3>
            <p>Deep learning algorithms trained on decades of market data</p>
            <div className="feature-border"></div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time Analysis</h3>
            <p>Instant predictions updated every millisecond</p>
            <div className="feature-border"></div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Pattern Recognition</h3>
            <p>Identify trends invisible to human traders</p>
            <div className="feature-border"></div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Encrypted</h3>
            <p>Military-grade security for your data</p>
            <div className="feature-border"></div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="section-header">
          <span className="section-tag">PROCESS</span>
          <h2>HOW IT WORKS</h2>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Data Ingestion</h3>
            <p>Our AI scans global markets, news, and social sentiment</p>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">02</div>
            <h3>AI Processing</h3>
            <p>Neural networks analyze patterns and correlations</p>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">03</div>
            <h3>Prediction Output</h3>
            <p>Receive actionable insights and confidence scores</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>READY TO DOMINATE THE MARKET?</h2>
          <p>Join thousands of traders using AI to make smarter decisions</p>
          <button className="btn-primary large">
            <span>ACTIVATE YOUR AI</span>
            <div className="btn-glow"></div>
          </button>
        </div>
        <div className="cta-circuit"></div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">STOCK<span className="accent">AI</span></span>
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 StockAI. All rights reserved. Not financial advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default RoboticStockLanding;