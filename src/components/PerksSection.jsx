import React from 'react';

export const perks = [
  {
    icon: '💱',
    text: 'Multi-currency transactions',
  },
  {
    icon: '🏦',
    text: 'Access to loans and financial products',
  },
  {
    icon: '💸',
    text: 'Various payment methods',
  },
  {
    icon: '🌍',
    text: 'Seamless international transactions',
  },
  {
    icon: '🖥️',
    text: 'Online banking services',
  },
];

const PerksSection = () => (
  <section
    className="perks-section"
    style={{
      background:
        'linear-gradient(90deg, #fff 0%, #e3f2fd 100%)',
      padding: '3rem 0',
    }}
  >
    <div
      style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '0 2rem',
      }}
    >
      <h2
        style={{
          color: '#1976d2',
          fontSize: '2.2rem',
          marginBottom: 32,
        }}
      >
        Perks of Opening a Corporate Bank Account
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
        }}
      >
        {perks.map((perk, idx) => (
          <div
            key={idx}
            style={{
              background: '#f5faff',
              borderRadius: 14,
              boxShadow: '0 2px 12px #1976d222',
              padding: '2rem 1.2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 140,
              fontSize: '1.15rem',
              color: '#222',
              fontWeight: 500,
              transition: 'transform 0.2s',
            }}
          >
            <span
              style={{
                fontSize: 38,
                marginBottom: 18,
              }}
            >
              {perk.icon}
            </span>
            {perk.text}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PerksSection;
