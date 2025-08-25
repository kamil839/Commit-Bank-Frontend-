import React from 'react';
import viewBg from '../assets/view.jpg';
import bgg from '../assets/bgg.png'; // Background image for the testimonials section
const testimonials = [
  {
    text: 'My experience with CommitBiz was amazing! The team guided me through every step.',
    author: 'Kanchan Garg',
    role: 'Entrepreneur',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    text: 'Fantastic crew to handhold the first few steps you take to start the business in the region.',
    author: 'Richard Eliab',
    role: 'Startup Founder',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    text: 'Exceptional service from Gazala and Mehreen. Highly recommended!',
    author: 'Rodrigo Olaechea',
    role: 'Business Owner',
    avatar: 'https://randomuser.me/api/portraits/men/44.jpg',
  },
];

const TestimonialsSection = () => (
  <section
    className="testimonials-section testimonials-grid-section full-width-section"
    style={{
      position: 'relative',
      overflow: 'hidden',
      // marginTop: '2rem',
      paddingTop: '5rem',
      
    }}
  >
    {/* Background image with low opacity and black overlay */}
    <img
      src={viewBg}
      alt="Testimonials Background"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: 0.15,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
    {/* Black overlay for darker shade */}
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `linear-gradient(rgb(0, 0, 0), rgba(0, 0, 0, 0.5))`,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
    <div style={{ position: 'relative', zIndex: 2 }}>
      <h2 style={{color: 'rgb(49, 110, 133)',marginTop:'4rem'}}>What our clients say about us</h2>
      <div className="testimonials-grid">
        {testimonials.map((t, idx) => (
          <div className="testimonial-card testimonial-card-modern" key={idx} >
            <div className="testimonial-card-row">
              <div className="testimonial-avatar">
                <img src={t.avatar} alt={t.author} />
              </div>
              <div className="testimonial-content">
                <p className="testimonial-text" style={{color:'white'}}>{t.text}</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{t.author}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
