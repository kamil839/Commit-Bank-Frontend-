import React from 'react';
import heroBg from '../assets/hero-bg.jpg';
import logo from '../assets/commitbiz-logo.png';


const HeroSection = () => (
  <section
    className="hero-section"
    style={{
      background: `url(${heroBg}) center/cover no-repeat`,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0, 0, 0, 0.79)',
        zIndex: 1,
        
      }}
    ></div>
    <div
      className="hero-content"
      style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '100vw',
        fontFamily: "times new roman, serif",
      }}
    >
      {/* Navbar removed: now rendered globally in App.jsx */}
      <div className="hero" style={{marginLeft: '6vw', marginTop:'3.5rem', marginRight  :'6rem'}}>
      <img src={logo} alt="Commitbiz Logo" style={{ width: 300,  }} className="animated-text animated-text-delay-1" />
      <h1 className="animated-text animated-text-delay-2" style={{ fontSize: '2.6rem', fontWeight: 700, lineHeight: 1.5, marginBottom: 10, marginTop: -20 }}>
        Your Business Needs a <span style={{ color: '#FFD700' }}>Corporate Bank<br />Account in UAE</span> - Open One Today!
      </h1>
      <p className="animated-text animated-text-delay-3" style={{ fontSize: '1.25rem', marginBottom: 10}}>
        We can simplify the process of corporate bank account opening in<br />the UAE with no hassle or delay!
      </p>
      <p className="animated-text animated-text-delay-4" style={{ fontWeight: 600, fontSize: '1.25rem', marginBottom: 10 }}>
        <span style={{ color: '#fff' }}>Timeline:</span> <span style={{ color: '#FFD700' }}>Within 1 business week*</span>
      </p>
      <button
        className="animated-text animated-text-delay-5"
        style={{
          background: '#8B1F24',
          color: '#fff',
          fontWeight: 700,
          fontSize: '1.3rem',
          padding: '1rem 2.5rem',
          border: 'none',
          borderRadius: 14,
          boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
          cursor: 'pointer',
          marginBottom: 10,
          transition: 'background 0.2s, color 0.2s, border 0.2s',
        }}
        onMouseOver={e => {
          e.currentTarget.style.background = '#fff';
          e.currentTarget.style.color = '#8B1F24';
          e.currentTarget.style.border = '2px solid #8B1F24';
        }}
        onMouseOut={e => {
          e.currentTarget.style.background = '#8B1F24';
          e.currentTarget.style.color = '#fff';
          e.currentTarget.style.border = 'none';
        }}
      >
        START YOUR JOURNEY NOW
      </button>
      <div className="animated-text animated-text-delay-5" style={{ fontSize: '1.1rem', color: '#eee', marginTop: 8 }}>*subject to compliance approval</div>
    </div>
    <div
      className="light-motion"
      aria-hidden="true"
    >
      <span className="light1"></span>
      <span className="light6"></span>
      <span className="light7"></span>
      <span className="light2"></span>
      <span className="light3"></span>
      <span className="light4"></span>
      <span className="light5"></span>
      <span className="light8"></span>
      <span className="light9"></span>
      <span className="light10"></span>
      <span className="light11"></span>
      </div>
    </div>
  </section>
);

export default HeroSection;
