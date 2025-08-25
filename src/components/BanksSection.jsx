import React from 'react';
import bgg from '../assets/bgg.png';
import bg7 from '../assets/bg2.jpg'; // Background image for the banks section

const BanksSection = () => (
  <section className="banks-section" id='bank-card'
  style={{
    marginTop: '8rem',
    marginBottom: '4.3rem',      
    background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bgg}) center/cover no-repeat`,
  }} >
    <h2 style={{color: 'rgb(56, 125, 152)',fontFamily:'times', fontSize:'37px', wordSpacing:'5px', marginTop:'25px'}}>We Work Closely With Several Banks</h2>
    <div className="banks-list">
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Emirates NBD Bank</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Emirates Islamic Bank</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>HSBC</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Commercial Bank of Dubai</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Dubai Islamic Bank (DIB)</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Abu Dhabi Islamic Bank</span>
      <span className='bank-items li-cards' style={{fontSize:'1.07rem',background: 'none',color: 'white',background: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.5)), url(${bg7}) center/cover no-repeat`, border: 'none',
               }}>Mashreq Bank</span>
    </div>
  </section>
);
export default BanksSection;
