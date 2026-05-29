import React from 'react';
import './Gallery.css';

const images = [
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700&q=85",
    alt: "Hair Styling"
  },
  {
    src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=700&q=85",
    alt: "Hair Coloring"
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700&q=85",
    alt: "Bridal Makeup"
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700&q=85",
    alt: "Salon Interior"
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=85",
    alt: "Facial Treatment"
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=700&q=85",
    alt: "Hair Cut"
  },
  {
    src: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=700&q=85",
    alt: "Men's Styling"
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=85",
    alt: "Hair Wash & Spa"
  },
  {
    src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=700&q=85",
    alt: "Nail Art"
  }
];

const Gallery = () => (
  <section id="gallery" className="section gallery-section">
    <div className="container">
      <div className="text-center" style={{ marginBottom: '3.5rem' }}>
        <h2 className="section-title">Our Best Work</h2>
        <p className="section-subtitle mx-auto">
          A glimpse of the amazing transformations and services at Greens Family Salon.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((img, i) => (
          <div key={i} className="gallery-item">
            <img
              src={img.src}
              alt={img.alt}
              className="gallery-img"
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://picsum.photos/seed/${i + 10}/600/400`;
              }}
            />
            <div className="gallery-caption">{img.alt}</div>
          </div>
        ))}
      </div>

      <div className="text-center" style={{ marginTop: '3rem' }}>
        <a
          href="https://instagram.com/greensfamilysaloonhyd"
          target="_blank" rel="noreferrer"
          className="btn btn-outline"
        >
          View More on Instagram
        </a>
      </div>
    </div>
  </section>
);

export default Gallery;
