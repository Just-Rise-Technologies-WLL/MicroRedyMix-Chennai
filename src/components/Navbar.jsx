import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.webp';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileActive, setMobileActive] = useState(false);
  const location = useLocation();
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileActive(false);
  }, [location]);

  // Lock body scrolling when mobile menu popup is open
  useEffect(() => {
    if (mobileActive) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileActive]);

  return (
    <nav className={`header-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo-link">
          <img src={logoImg} alt="Micro ReadyMix Concrete Logo" className="logo-img" style={{ height: '40px', objectFit: 'contain' }} />
        </Link>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileActive(!mobileActive)}
          aria-label="Toggle navigation menu"
        >
          {mobileActive ? '✕' : '☰'}
        </button>

        <ul className={`nav-menu ${mobileActive ? 'active' : ''}`}>
          <li className="nav-item">
            <NavLink to="/" end>Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/products">Grades &amp; Solutions</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/calculator">Mix Calculator</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/infrastructure">Infrastructure</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact">Contact Us</NavLink>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className="cta-button"
              onClick={() => {
                setMobileActive(false);
                openQuoteModal();
              }}
            >
              Get a Quote
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
