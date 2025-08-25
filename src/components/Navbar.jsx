import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import { FaHome, FaStar, FaListAlt, FaInfoCircle, FaQuoteRight, FaEnvelope, FaThumbsUp } from 'react-icons/fa';

const navItems = [
  { name: 'Hero', path: '/', icon: <FaHome /> },
  { name: 'Importance', path: '/importance', icon: <FaStar /> },
  { name: 'Characteristics', path: '/characteristics', icon: <FaListAlt /> },
  { name: 'Facts', path: '/facts', icon: <FaInfoCircle /> },
  { name: 'Why Choose Us', path: '/why-choose-us', icon: <FaThumbsUp /> },
  { name: 'Contact', path: '/contact', icon: <FaEnvelope /> },
  { name: 'Testimonials', path: '/testimonials', icon: <FaQuoteRight /> },
];

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage for theme preference
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'navbar-link active' : 'navbar-link'
              }
              end={item.path === '/'}
            >
              <span className="navbar-icon" style={{ marginRight: 8, fontSize: '1.2em', verticalAlign: 'middle' }}>{item.icon}</span>
              {item.name}
            </NavLink>
          </li>
        ))}
        <li>
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'inherit',
              fontSize: '1.2em',
              marginLeft: 12,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {theme === 'dark' ? '🌞 Light' : '🌙 Dark'}
          </button>
        </li>
      </ul>
    </nav>
  );
};


export default Navbar;
