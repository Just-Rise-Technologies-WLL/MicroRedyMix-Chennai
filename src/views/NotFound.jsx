import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuoteModal } from '../context/QuoteModalContext';

export default function NotFound() {
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    document.title = '404 — Page Not Found | Micro ReadyMix Concrete';
    let robotsMeta = document.head.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, follow');

    return () => {
      const meta = document.head.querySelector('meta[name="robots"]');
      if (meta) {
        meta.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      }
    };
  }, []);

  return (
    <section style={{ background: 'var(--color-bg-main)', minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div
          className="reveal in-view"
          style={{
            maxWidth: '680px',
            margin: '2rem auto',
            background: '#FFFFFF',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '3rem 2.25rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '0.35rem 1rem',
              borderRadius: '999px',
              background: 'rgba(247, 140, 42, 0.12)',
              border: '1px solid rgba(247, 140, 42, 0.35)',
              color: '#F78C2A',
              fontWeight: 800,
              fontSize: '0.8rem',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}
          >
            Error 404 • Page Not Found
          </div>

          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3.5rem, 8vw, 5.2rem)',
              fontWeight: 800,
              lineHeight: 1,
              color: '#2B4226',
              marginBottom: '0.75rem'
            }}
          >
            4<span style={{ color: '#F78C2A' }}>0</span>4
          </div>

          <h1 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.95rem)', color: 'var(--color-text-main)', marginBottom: '0.75rem' }}>
            This Page Has Moved or Does Not Exist
          </h1>
          <p style={{ fontSize: '0.96rem', color: 'var(--color-text-sub)', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 2rem auto' }}>
            Looking for ready-mix concrete grades, volume calculation, or dispatch across Chennai, Tiruvallur, Kanchipuram, and Chengalpattu? Jump directly to any section below:
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <Link to="/" className="cta-button" style={{ textDecoration: 'none' }}>
              Back to Home →
            </Link>
            <button type="button" className="btn-secondary" onClick={() => openQuoteModal()}>
              Request a Free Quote
            </button>
          </div>

          <div
            style={{
              paddingTop: '1.35rem',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              justifyContent: 'center',
              gap: '1.25rem',
              flexWrap: 'wrap',
              fontSize: '0.88rem',
              fontWeight: 600
            }}
          >
            <Link to="/products" style={{ color: '#2B4226', textDecoration: 'none' }}>M7.5 – M90 Grades</Link>
            <Link to="/calculator" style={{ color: '#2B4226', textDecoration: 'none' }}>Mix Calculator</Link>
            <Link to="/infrastructure" style={{ color: '#2B4226', textDecoration: 'none' }}>Plants &amp; Fleet</Link>
            <Link to="/contact" style={{ color: '#2B4226', textDecoration: 'none' }}>Contact Us</Link>
            <a href="tel:+917550253167" style={{ color: '#F78C2A', textDecoration: 'none' }}>Call: +91 75502 53167</a>
          </div>
        </div>
      </div>
    </section>
  );
}
