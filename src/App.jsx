import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Navbar from './components/Navbar';
import Home from './views/Home';
import About from './views/About';
import Products from './views/Products';
import MixCalculator from './views/MixCalculator';
import Infrastructure from './views/Infrastructure';
import ContactForm from './components/ContactForm';
import PageLoader from './components/PageLoader';
import WhatsAppWidget from './components/WhatsAppWidget';
import QuoteModal from './components/QuoteModal';
import { QuoteModalProvider } from './context/QuoteModalContext';

// Smooth momentum scrolling using Lenis
function SmoothScrollHandler() {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [location.pathname]);

  return null;
}

// Intersection Observer for scroll triggers
function ScrollRevealHandler() {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

      const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
      revealElements.forEach((el) => observer.observe(el));

      return () => {
        revealElements.forEach((el) => observer.unobserve(el));
      };
    }, 150);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <QuoteModalProvider>
      <Router>
        {/* Visual Page Loader */}
        <PageLoader />

        {/* WhatsApp Floating Chat Widget */}
        <WhatsAppWidget />

        {/* Global Get a Quote Popup Modal */}
        <QuoteModal />

        {/* Smooth Scroll Momentum */}
        <SmoothScrollHandler />

        {/* Scroll Trigger Observer */}
        <ScrollRevealHandler />

        {/* Header Navigation */}
        <Navbar />

        {/* Main Multi-page Sections */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/calculator" element={<MixCalculator />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/contact" element={<ContactForm />} />
          </Routes>
        </main>

        {/* Footer Details */}
        <footer>
          <div className="container footer-grid">
            <div className="footer-about">
              <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-main)' }}>
                Micro<span style={{ color: 'var(--color-brand)' }}>Concrete</span>
              </h3>
              <p style={{ marginTop: '1rem', color: 'var(--color-text-sub)' }}>
                Chennai's leading ISO 9001:2015 certified ready-mix concrete provider. Delivering strength, precision, and structural reliability since 2021.
              </p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/products">Grades &amp; Solutions</Link></li>
                <li><Link to="/calculator">Mix Calculator</Link></li>
                <li><Link to="/infrastructure">Infrastructure</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h4>Get in Touch</h4>
              <ul className="footer-contact-list">
                <li>Phone: +91 82207 96037</li>
                <li>Email: info@microreadymixconcrete.com</li>
                <li>Unit I: Poonamallee, Chennai – 600076</li>
                <li>Unit II: Mambakkam, Chennai – 600127</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Micro ReadyMix Concrete. All Rights Reserved. Developed by <a href="https://justrise.bh" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-brand)', textDecoration: 'none', fontWeight: '600' }}>justrise.bh</a></p>
          </div>
        </footer>
      </Router>
    </QuoteModalProvider>
  );
}

export default App;
