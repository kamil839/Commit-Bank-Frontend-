import React, { useState } from 'react';

const faqs = [
  {
    question: 'What documents are required?',
    answer: 'Passport copy, trade license, MOA, etc.'
  },
  {
    question: 'Is a minimum deposit required?',
    answer: 'Varies by bank.'
  },
  {
    question: 'How long does it take?',
    answer: 'Usually within 1 business week.'
  },
  {
    question: 'Can I open an account if my business is not registered in UAE?',
    answer: 'Special conditions apply.'
  }
];

const FAQSection = () => {
  const [open, setOpen] = useState(null);
  const toggle = idx => setOpen(open === idx ? null : idx);

  return (
    <section className="faq-section modern-faq-section full-width-section">
      <h2 style={{color:'rgb(56, 125, 152)'}}>Frequently Asked Questions (FAQs)</h2>
      <div className="faq-list">
        {faqs.map((faq, idx) => (
          <div className={`faq-item${open === idx ? ' open' : ''}`} key={idx}>
            <button className="faq-question" onClick={() => toggle(idx)}>
              {faq.question}
              <span className="faq-arrow">{open === idx ? '▲' : '▼'}</span>
            </button>
            <div className="faq-answer" style={{ maxHeight: open === idx ? 200 : 0 }}>
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
