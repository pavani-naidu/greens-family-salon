import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import './Contact.css';

const info = [
  {
    icon: <MapPin size={22}/>,
    title: "Address",
    content: "13th Phase Rd, opposite Prajay Megapolis, KPHB Colony, Hyderabad — 500085"
  },
  {
    icon: <Clock size={22}/>,
    title: "Working Hours",
    content: "Monday – Sunday: 8:00 AM – 9:30 PM"
  },
  {
    icon: <Phone size={22}/>,
    title: "Phone",
    content: "+91 90004 63888",
    href: "tel:+919000463888"
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
    title: "Instagram",
    content: "@greensfamilysaloonhyd",
    href: "https://instagram.com/greensfamilysaloonhyd"
  },
];

const Contact = () => (
  <section id="contact" className="section contact-section">
    <div className="container">
      <div className="text-center" style={{ marginBottom: '3.5rem' }}>
        <span className="tag">Find Us</span>
        <h2 className="section-title">Visit Us Today</h2>
        <p className="section-subtitle mx-auto">We'd love to see you. Walk in anytime or book your slot on WhatsApp.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info-box">
          {info.map((item, i) => (
            <div key={i} className="info-row">
              <div className="info-icon-wrap">{item.icon}</div>
              <div>
                <p className="info-label">{item.title}</p>
                {item.href
                  ? <a href={item.href} target="_blank" rel="noreferrer" className="info-value link">{item.content}</a>
                  : <p className="info-value">{item.content}</p>
                }
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment%20at%20Greens%20Family%20Salon"
            target="_blank" rel="noreferrer"
            className="btn btn-primary wa-btn"
          >
            Book via WhatsApp
          </a>
        </div>

        <div className="map-wrap">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.3717634!2d78.3882!3d17.4908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb918d0b57b0bd%3A0x28f0ef2c9d5b0bd5!2sKPHB%20Phase%2013%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1717000000000!5m2!1sen!2sin"
            width="100%" height="100%"
            style={{ border: 0 }}
            allowFullScreen="" loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Greens Family Salon — KPHB Colony, Hyderabad"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
