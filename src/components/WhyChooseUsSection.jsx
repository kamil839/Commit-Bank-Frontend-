import React from 'react';
import bgg from '../assets/bgg.png';

const WhyChooseUsSection = () => {
  return (
    <section className="why-choose-section full-width-section container-fluid py-6" style={{background: `linear-gradient(rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0.5)), url(${bgg}) center/cover no-repeat`,
    color: '#232526', overflow: 'hidden', }}>
      <div className="row justify-content-center">
        <div className="col-12">
          <h2 className="text-center mb-4" style={{ fontSize: '2.2rem', fontFamily: 'Times New Roman, Times, serif' , marginTop:'5rem'}}>
            <span style={{ color: 'rgb(56, 125, 152)', fontWeight: 700 }}>Why  Choose </span>&nbsp;
            <span style={{ color: 'rgb(56, 125, 152)', fontWeight: 700 }}>Commitbiz LLC ?</span>
          </h2>
          <p className="text-center mx-auto mb-5" style={{ fontSize: '1.2rem', maxWidth: '80vw', color: 'white', lineHeight: 2, padding: '30px'}}>
            Commitbiz, a corporate service provider specialised in providing customised solutions for business setup in UAE and the Middle East. Our experts, with in-depth knowledge of the local banking system and regulations, can ensure that the process of opening a business bank account in the UAE is efficient and hassle-free. From choosing the most appropriate banking partner to documentation, we can take care of all the steps. As we work closely with banks, it enables us to facilitate and enhance direct communication, and curb any challenges occasioned. We also meticulously ensure the business is compliant with UAE banking norms
          </p>
        </div>
      </div>
      <div className="why-choose-cards-horizontal">
        <div className="why-choose-card text-center equal-card-size" id='glass-card'>
          <div className="why-choose-icon" style={{ fontSize: '1.7rem', marginBottom: '0.5rem', display: 'inline-block', transition: 'transform 0.5s' }}>
            <span role="img" aria-label="Clients">👥</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>10,000+</div>
          <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>Clients</div>
        </div>
        <div className="why-choose-card text-center equal-card-size" id='glass-card'>
          <div className="why-choose-icon" style={{ fontSize: '1.7rem', marginBottom: '0.5rem', display: 'inline-block', transition: 'transform 0.5s' }}>
            <span role="img" aria-label="Experience">⭐</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>18+</div>
          <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>Years of Experience</div>
        </div>
        <div className="why-choose-card text-center equal-card-size" id='glass-card'>
          <div className="why-choose-icon" style={{ fontSize: '1.7rem', marginBottom: '0.5rem', display: 'inline-block', transition: 'transform 0.5s' }}>
            <span role="img" aria-label="Locations">📍</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>10</div>
          <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>Locations</div>
        </div>
        <div className="why-choose-card text-center equal-card-size" id='glass-card'>
          <div className="why-choose-icon" style={{ fontSize: '1.7rem', marginBottom: '0.5rem', display: 'inline-block', transition: 'transform 0.5s' }}>
            <span role="img" aria-label="Nationalities">🏳️</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>150+</div>
          <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>Nationalities Served</div>
        </div>
        <div className="why-choose-card text-center equal-card-size" id='glass-card'>
          <div className="why-choose-icon" style={{ fontSize: '1.7rem', marginBottom: '0.5rem', display: 'inline-block', transition: 'transform 0.5s' }}>
            <span role="img" aria-label="Staff">✴️</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>20</div>
          <div style={{ fontSize: '0.95rem', marginTop: '0.3rem' }}>Diversified Staff Nationalities</div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
