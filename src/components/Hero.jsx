import React from 'react';
import { Calendar, ArrowDown } from 'lucide-react';
import './Hero.css';

const INSTAGRAM = 'https://instagram.com/greensfamilysaloonhyd';
const INSTA_HANDLE = '@greensfamilysaloonhyd';
const WA_LINK = 'https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment%20at%20Greens%20Family%20Salon';

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-overlay" />

    <div className="container hero-body">
      <div className="hero-text">

        {/* Welcome tag */}
        <span className="tag">Welcome to Greens Family Salon & Spa</span>

        <h1 className="hero-title">
          Look Good.<br />
          <span className="hero-accent">Feel Great.</span>
        </h1>

        <p className="hero-sub">
          Premium hair, beauty & spa services for the whole family —
          right here in KPHB Colony, Hyderabad.
        </p>

        {/* Quick action buttons */}
        <div className="hero-btns">
          <a href="#services" className="btn btn-outline btn-lg">
            See Services
          </a>
        </div>

        {/* Trust bar */}
        <div className="hero-trust">
          <div className="trust-item"><span className="trust-num">10+</span><span className="trust-label">Years Open</span></div>
          <div className="trust-divider" />
          <div className="trust-item"><span className="trust-num">500+</span><span className="trust-label">Happy Clients</span></div>
          <div className="trust-divider" />
          <div className="trust-item"><span className="trust-num">4.9★</span><span className="trust-label">Google Rating</span></div>
        </div>

        {/* Book on WhatsApp — below trust bar */}
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg hero-wa-btn">
          <Calendar size={18} />
          Book on WhatsApp
        </a>

        {/* Instagram — clearly visible below */}
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hero-insta">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
          </svg>
          {INSTA_HANDLE}
        </a>

      </div>
    </div>

    <a href="#about" className="scroll-down" aria-label="Scroll down">
      <ArrowDown size={22} />
    </a>
  </section>
);

export default Hero;
