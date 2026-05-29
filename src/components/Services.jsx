import React from 'react';
import { Scissors, Palette, Sparkles, Smile, Flower2, HeartHandshake, Baby, Star } from 'lucide-react';
import './Services.css';

const services = [
  { icon: <Scissors size={28}/>, title: "Haircuts",        desc: "Stylish cuts for men, women & kids.",           price: "₹200", priceNote: "onwards" },
  { icon: <Sparkles size={28}/>, title: "Hair Styling",    desc: "Blow-dry, straightening & curls.",             price: "₹500", priceNote: "onwards" },
  { icon: <Palette size={28}/>,  title: "Hair Coloring",   desc: "Highlights, global color & root touch-ups.",   price: "₹800", priceNote: "onwards" },
  { icon: <Smile size={28}/>,    title: "Facial & Skin",   desc: "Rejuvenating facials for glowing skin.",       price: "₹600", priceNote: "onwards" },
  { icon: <Flower2 size={28}/>,  title: "Bridal Makeup",   desc: "Stunning bridal looks for your big day.",      price: "₹5,000", priceNote: "onwards" },
  { icon: <HeartHandshake size={28}/>, title: "Spa & Relaxation", desc: "Head massage & hair spa treatments.",  price: "₹700", priceNote: "onwards" },
  { icon: <Baby size={28}/>,     title: "Kids Haircuts",   desc: "Gentle, fun cuts for little ones.",            price: "₹150", priceNote: "onwards" },
  { icon: <Star size={28}/>,     title: "Party Makeup",    desc: "Get glam for every occasion.",                 price: "₹1,500", priceNote: "onwards" },
];

const WA_LINK = "https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment%20at%20Greens%20Family%20Salon";

const Services = () => (
  <section id="services" className="section services-section">
    <div className="container">
      <div className="text-center" style={{ marginBottom: '3.5rem' }}>
        <span className="tag">Our Services</span>
        <h2 className="section-title">What We Offer</h2>
        <p className="section-subtitle mx-auto">
          Everything your family needs — haircuts, styling, makeup, spa & more — all under one roof.
        </p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <a key={i} href={WA_LINK} target="_blank" rel="noreferrer" className="service-card">
            <div className="svc-icon">{s.icon}</div>
            <h3 className="svc-title">{s.title}</h3>
            <p className="svc-desc">{s.desc}</p>
            <div className="svc-footer">
              <div className="svc-pricing">
                <span className="svc-from">Starting at</span>
                <span className="svc-price">{s.price}</span>
              </div>
              <span className="svc-book-btn">Book Now →</span>
            </div>
          </a>
        ))}
      </div>

      {/* Section-level CTA */}
      <div className="services-cta-bar">
        <p className="cta-bar-text">Can't find what you're looking for? We offer many more services!</p>
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary">
          Ask on WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default Services;
