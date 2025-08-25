import React from 'react';
import bg2 from '../assets/bg2.jpg'; // Background image for the contact section
const ContactSection = () => (
  <section className="contact-section modern-contact-section full-width-section">
    <div className="contact-content">
      <div className="contact-info" style={{
        background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg2}) center/cover no-repeat`,
        
      }}>
        <h2>Don't Miss Out, Connect with Our Experts!</h2>
        <p>
          <span role="img" aria-label="email" style={{marginRight: '8px', fontSize: '1.2em'}}>📧</span>
          Email: <a href="mailto:info@commitbiz.com"> info@commitbiz.com</a>
        </p>
        <p>
          <span role="img" aria-label="phone" style={{marginRight: '8px', fontSize: '1.2em'}}>📞</span>
          Phone: <a href="tel:+97144397647">+971 44397647</a>
        </p>
        <div className="contact-socials">
          <a href="#" title="WhatsApp" className="contact-social whatsapp">💬</a>
          <a href="#" title="LinkedIn" className="contact-social linkedin">in</a>
          <a href="#" title="Facebook" className="contact-social facebook">f</a>
        </div>
      </div>
      <form className="contact-form" style={{
        background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg2}) center/cover no-repeat`,
        
      }}>
        <div className="input-icon-group">
          <span className="input-icon" role="img" aria-label="name">👤</span>
          <input type="text" placeholder="Name" required />
        </div>
        <div className="input-icon-group">
          <span className="input-icon" role="img" aria-label="email">📧</span>
          <input type="email" placeholder="Email" required />
        </div>
        <div className="input-icon-group">
          <span className="input-icon" role="img" aria-label="phone">📞</span>
          <input type="text" placeholder="Phone Number" required />
        </div>
        <div className="input-icon-group">
          <span className="input-icon" role="img" aria-label="inquiry">✉️</span>
          <textarea placeholder="Your Inquiry" required></textarea>
        </div>
        <button type="submit">
          <span role="img" aria-label="send" style={{marginRight: '8px', fontSize: '1.1em'}}>📤</span>
          Submit
        </button>
      </form>
    </div>
  </section>
);
export default ContactSection;
