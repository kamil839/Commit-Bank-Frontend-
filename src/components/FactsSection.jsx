import React from 'react';
import featuresImg from '../assets/features.jpg';
import bgg from '../assets/bgg.png'; // Background image for the section
import FAQSection from './FAQSection';
import ContactSection from './ContactSection';

const FactsSection = () => (
  <section className="facts-section-bg full-width-section" 
    style={{
      width: '100vw',
      minWidth: '100vw',
      position: 'relative',
      background: `linear-gradient(rgba(0, 0, 0, 0.86), rgba(0, 0, 0, 0.53)), url(${bgg}) center/cover no-repeat`,
      boxSizing: 'border-box', 
      paddingTop: '13rem',
      zIndex: 1,
      }}
      > 

    <center><div className="facts-section-card " 
       style={{ 
        background: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.5)), url(${bgg}) center/cover no-repeat`,
        }} >
      <div className="facts-img-col">
        <img src={featuresImg} alt="Features Illustration" className="facts-img" />
      </div>
      <div className="facts-content-col" >
        <h2 className="facts-title" style={{color: 'rgb(56, 125, 152)'}}>Characteristics of Business Bank Account</h2>
        <ul className="facts-list">
          <li style={{color: '#f3f1efff'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> Makes it easy for businesses to expand globally</li>
          <li style={{color: '#e5e4e2'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> Zero balance options available</li>
          <li style={{color: '#e5e4e2'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> A business bank account is essential for audits and financial reporting</li>
          <li style={{color: '#e5e4e2'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> Enjoy financial security as UAE banks have strict compliance standards</li>
          <li style={{color: '#e5e4e2'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> Allows businesses to comply with local tax regulations</li>
          <li style={{color: '#e5e4e2'}}><span className="facts-check" style={{color:'rgb(47, 114, 141)'}}>✔</span> Can access various tools to manage cash flow</li>
        </ul>
      </div>
    </div></center>
    <FAQSection />
    <ContactSection />
  </section>
);
export default FactsSection;
