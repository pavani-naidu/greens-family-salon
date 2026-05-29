import React from 'react';
import logoImg from '../assets/logo.png';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-inner">

        <div className="footer-brand">
          <img src={logoImg} alt="Greens Family Salon" className="footer-logo" />
          <p className="footer-tagline">
            Premium hair, beauty & spa services for the whole family.
            KPHB Colony, Hyderabad.
          </p>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-list">
            {['Home','About','Services','Gallery','Reviews','Contact'].map(l => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="footer-link">{l}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-list">
            <li><a href="tel:+919000463888" className="footer-link">+91 90004 63888</a></li>
            <li><a href="https://instagram.com/greensfamilysaloonhyd" target="_blank" rel="noreferrer" className="footer-link">@greensfamilysaloonhyd</a></li>
            <li className="footer-link-plain">Mon–Sun: 8 AM – 9:30 PM</li>
          </ul>
        </div>

      </div>
    </div>

    <div className="footer-bottom">
      <div className="container footer-bottom-inner">
        <p>© {new Date().getFullYear()} Greens Family Salon & Beauty Parlour. All rights reserved.</p>
        <p>Crafted with care in Hyderabad</p>
      </div>
    </div>
  </footer>
);

export default Footer;
