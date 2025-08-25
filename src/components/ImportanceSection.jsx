import React from 'react';
import importanceImg from '../assets/importance.png';
import importanceImg2 from '../assets/hero-bg1.jpg'; // Example image, replace with actual if needed
import bgg from '../assets/bgg.png';
import bg2 from '../assets/bg2.jpg';
import { perks } from './PerksSection'; // Import perks array only

const ImportanceSection = () => {
  return (
    <section
      style={{
        width: '100vw',
        minWidth: '100vw',
        // marginTop: '-3.2rem',
        background: `linear-gradient(rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0.5)), url(${bgg}) center/cover no-repeat`,
        // padding: '3rem 0',
        boxSizing: 'border-box',
        zIndex: 1,
        borderRadius: 0,  
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '3rem',
      }}

    >
        {/* Importance Content */}
        <div style={{ display: 'flex', flex: 1, minWidth: 320, borderRadius: 16, padding: '1.5rem',marginBottom: '4rem',justifyContent: 'center', alignItems: 'center', flexDirection: 'row', marginTop:'5rem' }} className='glass-card'>
          <div style={{  marginTop: 36, marginBottom: 12, marginRight: 20, }}>
            <img src={importanceImg} alt="Bank Importance" className="importance-img" style={{ width: 400, borderRadius: 16,  }} />
          </div>
         <div style={{textAlign: 'left', fontFamily: 'times', color: 'rgb(254, 254, 254)',paddingLeft: 20,paddingTop: 40, }}> 
          <h2 style={{ color: '#f0e68c ', fontSize: '2.2rem', marginBottom: 32, fontFamily: 'times', }}>
            Importance of a Corporate Bank Account in UAE
          </h2>
          <p style={{ fontSize: ' 1.18rem', color: 'rgb(227, 218, 218)', lineHeight: 2 }}>
            The UAE serves as a hub for international business, trade and meeting legal requirements.<br />
            Opening a corporate bank account is essential for managing financial transactions, ensuring transparency,<br /> and meeting legal requirements. It enables businesses to operate efficiently.<br />
            It enables businesses to operate efficiently.
          </p></div>
        </div>

      <div style={{ display: 'flex', flex: 1, minWidth: 320, borderRadius: 16, padding: '1.5  rem',marginBottom: '7rem',justifyContent: 'center', alignItems: 'center', flexDirection: 'row', }} className='glass-card'>
         <div style={{textAlign: 'left', fontFamily: 'times', color: 'rgb(254, 254, 254)',paddingRight: 15,paddingTop: 40, }}> 
          <h2 style={{ color: '#f0e68c ', fontSize: '2.2rem', marginBottom: 32, fontFamily: 'times', }}>
            Importance of a Corporate Bank Account in UAE
          </h2>
          <p style={{ fontSize: '1.18 rem', color: 'rgb(227, 218, 218)', lineHeight: 2 }}>
            The UAE serves as a hub for international business and trade. A corporate bank account is essential<br />
            Opening a corporate bank account is essential for managing financial transactions, ensuring transparency,<br /> and meeting legal requirements. It enables businesses to operate efficiently. It enables businesses to<br />
            It enables businesses to operate efficiently.
          </p></div>
          <div style={{  marginTop: 56, marginBottom: 12, marginLeft: 20, }}>
            <img src={importanceImg2} alt="Bank Importance" className="importance-img" style={{ width: 400, borderRadius: 16,  }} />
          </div> 
        </div>

        {/* Perks Content */}
        <div className="importance-perks-responsive" style={{ display: 'flex', flex: 1, borderRadius: 16, padding: '1.5rem',marginBottom: '4rem',justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
          <h2 style={{ color: 'rgb(56, 125, 152)', fontSize: '2.5rem', marginBottom: 52, textAlign: 'center', fontFamily: 'times' }}>
            Perks of Opening a Corporate Bank Account
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2.5rem',
              padding: '0 1rem',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {perks.map((perk, idx) => (
              <div
                key={idx}
                style={{
                  // background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg2}) center/cover no-repeat`,
                  borderRadius: 14,
                  boxShadow: '0 2px 12px #1976d222',
                  padding: '1.61rem 1.2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 140,
                  fontSize: '1.2rem',
                  color: 'white',
                  fontWeight: 500,
                  transition: 'transform 0.3s',
                  // transition: 'box-shadow 0.3s, filter 0.3',
                  // boxShadow: '0 8px 32px 0 rgba(208, 228, 243, 0.97), 0 1px 8px 0 #3a3e4388',
                }}
                className="perk-item" id='glass-card'
              >
                <span className="perk-icon" style={{ fontSize: 50, marginBottom: 18, display: 'inline-block', transition: 'transform 0.5s' }}>{perk.icon}</span>
                <span style={{fontSize:"1.07rem"}}>{perk.text}</span> 
              </div>
            ))}
          </div>
        </div>
      
   </section>
  );
};

export default ImportanceSection;

// Add CSS for flip effect to App.css
