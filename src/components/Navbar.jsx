import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Home',     href: '#home' },
    { name: 'About',    href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery',  href: '#gallery' },
    { name: 'Reviews',  href: '#reviews' },
    { name: 'Contact',  href: '#contact' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <a href="#home" className="logo-wrap">
          <img src={logoImg} alt="Greens Family Salon" className="nav-logo" />
        </a>

        <nav className="desktop-links">
          {links.map(l => (
            <a key={l.name} href={l.href} className="nav-link">{l.name}</a>
          ))}
        </nav>

        <a
          href="https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment"
          target="_blank" rel="noreferrer"
          className="btn btn-primary nav-cta"
        >
          Book Now
        </a>

        <button className="burger" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        {links.map(l => (
          <a key={l.name} href={l.href} className="mob-link" onClick={() => setIsOpen(false)}>
            {l.name}
          </a>
        ))}
        <a
          href="https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment"
          target="_blank" rel="noreferrer"
          className="btn btn-primary mob-cta"
          onClick={() => setIsOpen(false)}
        >
          Book Now
        </a>
      </div>
    </header>
  );
};

export default Navbar;
