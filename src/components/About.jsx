import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import './About.css';

const features = [
  "10+ years serving KPHB Colony families",
  "Skilled, friendly & professional team",
  "Clean, hygienic salon environment",
  "Affordable prices, premium quality",
];

const About = () => (
  <section id="about" className="section about-section">
    <div className="container about-grid">

      <div className="about-img-wrap">
        <img
          src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80"
          alt="Greens Family Salon interior"
          className="about-img"
        />
        <div className="about-badge">
          <span className="badge-num">10+</span>
          <span className="badge-label">Years of Excellence</span>
        </div>
      </div>

      <div className="about-content">
        <span className="tag">About Us</span>
        <h2 className="section-title">Your Neighbourhood<br/> <em>Family Salon</em></h2>
        <p className="section-subtitle">
          Located in KPHB Colony, Hyderabad, Greens Family Salon has been the trusted choice for hair, beauty & spa services for over 10 years. We treat every client like family.
        </p>

        <ul className="about-features">
          {features.map((f, i) => (
            <li key={i} className="about-feature-item">
              <CheckCircle2 size={20} className="check-icon" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <a href="#services" className="btn btn-primary" style={{ marginTop: '2rem' }}>
          Explore Services
        </a>
      </div>
    </div>
  </section>
);

export default About;
