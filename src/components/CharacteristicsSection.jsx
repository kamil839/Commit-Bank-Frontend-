import React from 'react';
import BanksSection from './BanksSection';
import bgg from '../assets/bgg.png';
import WhyChooseUsSection from './WhyChooseUsSection';
import bg7 from '../assets/bg2.jpg';

const CharacteristicsSection = () => (
  <section
    className="characteristics-section"
    style={{
      width: '100vw',
      minWidth: '100vw',
      background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bgg}) center/cover no-repeat`,
      padding: '3rem 0',
      paddingTop: '12rem',
      boxSizing: 'border-box', 
      zIndex: 1,
      marginTop: '-2.8rem',
    }}
  >
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 2rem', boxSizing: 'border-box' }}>
      <h2 style={{ color: 'rgb(56, 125, 152)', fontSize: '2.5rem', marginBottom: 50, textAlign: 'center', fontFamily: 'times' }}>Characteristics of Business Bank Account</h2>
      <ul style={{ fontSize: '1.25rem', color: 'white', lineHeight: 2, marginBottom: 60, listStyle: 'disc inside', paddingLeft: 0 }}>
        <li className='li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
         }}>Zero balance options</li>
        <li className='li-cards' style={{background: 'none',fontSize:'1.07rem',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none', 
         }}>Essential for audits</li>
        <li className='li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none', 
         }}>Strict compliance </li>
        <li className='li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none', 
         }}>Compliance with local </li>
        <li className='li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none', 
         }}>Cash management</li>
      </ul>
      <BanksSection />
      <WhyChooseUsSection />
      
    </div>
  </section>
);
export default CharacteristicsSection;
