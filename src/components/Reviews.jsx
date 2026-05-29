import React from 'react';
import { Star } from 'lucide-react';
import './Reviews.css';

const reviews = [
  {
    name: "Priya Sharma",
    text: "Very professional staff and excellent service. Best family salon in KPHB! Highly recommend for bridal makeup.",
    rating: 5,
    initials: "PS"
  },
  {
    name: "Rahul Verma",
    text: "Great haircut and beard styling. The place is hygienic and the staff is very polite. Will definitely visit again!",
    rating: 5,
    initials: "RV"
  },
  {
    name: "Anjali Reddy",
    text: "Loved the hair spa and facial. So relaxing and my skin feels amazing after. Top notch service at affordable prices!",
    rating: 5,
    initials: "AR"
  },
];

const WA_LINK = "https://wa.me/919000463888?text=Hi%20I%20want%20to%20book%20an%20appointment%20at%20Greens%20Family%20Salon";

const Stars = ({ count }) => (
  <div className="stars">
    {[...Array(count)].map((_, i) => (
      <Star key={i} size={15} fill="#f5a623" color="#f5a623" />
    ))}
  </div>
);

const Reviews = () => (
  <section id="reviews" className="section reviews-section">
    <div className="container">
      <div className="reviews-top">
        <div>
          <span className="tag">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        <div className="overall-score">
          <span className="score-num">4.9</span>
          <Stars count={5} />
          <span className="score-label">Based on 500+ Reviews</span>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <Stars count={r.rating} />
            <p className="review-text">"{r.text}"</p>
            <div className="reviewer">
              <div className="reviewer-avatar">{r.initials}</div>
              <span className="reviewer-name">{r.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA after reviews — convert trust into bookings */}
      <div className="reviews-cta">
        <div className="reviews-cta-text">
          <p className="rcta-heading">Join 500+ happy clients in KPHB Colony</p>
          <p className="rcta-sub">Book your appointment in seconds on WhatsApp — no waiting!</p>
        </div>
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
          Book on WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default Reviews;
