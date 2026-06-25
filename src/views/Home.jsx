import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';

const clientNames = [
  'ACE Structural Engineering', 'Adith Value Homes', 'aindro', 'Amudha Civil Construction',
  'Anussh Builders', 'AVP & Associates', 'Build Craft', 'BBCL', 'Brick & Bolt',
  'Cubes Infrastructure', 'Chakran', 'Chirakkal Automotive', 'Macc', 'Fairland Homes',
  'Falcon Constructions', 'GV Builders & Developers', 'Green Homes', 'Impact Homes',
  'JSW One Homes', 'JN Infra', 'Patson', 'Priya Construction', 'Royal Constructions',
  'SMR Enterprises', 'SF Surya Foundation', 'Sree Infrastructure', 'Sri Sai Foundation',
  'TransGlobal', 'Transstroy', 'Visalam', 'Vista', 'VR Foundation'
];

export default function Home() {
  useEffect(() => {
    document.title = "Micro ReadyMix Concrete | Premium RMC Supplier Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Micro ReadyMix Concrete is Chennai's leading ISO 9001:2015 certified manufacturer of high-performance ready-mix concrete. Dual automated plants serving Poonamallee and Mambakkam.");
    }
  }, []);

  return (
    <div>
      {/* Hero Banner Section */}
      <Hero />

      {/* Feature Teasers */}
      <section style={{ background: 'rgba(29, 32, 38, 0.2)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="vm-card reveal delay-1" style={{ background: 'var(--color-bg-card)' }}>
              <h3 style={{ color: 'var(--color-brand)' }}>Strategic Locations</h3>
              <p>Operating dual batching plants in Poonamallee (serving North &amp; West Chennai) and Mambakkam (serving South &amp; East Chennai) for prompt delivery.</p>
              <Link to="/about" style={{ color: 'var(--color-brand)', fontWeight: '600', textDecoration: 'none', marginTop: 'auto', display: 'inline-block', fontSize: '0.9rem' }}>
                Learn More →
              </Link>
            </div>

            <div className="vm-card reveal delay-2" style={{ background: 'var(--color-bg-card)' }}>
              <h3 style={{ color: 'var(--color-brand)' }}>Quality Standards</h3>
              <p>Complying with IS 456:2000, IS 10262, and IS 516 standards. Providing certified 7-day and 28-day concrete compressive test results to customers.</p>
              <Link to="/products" style={{ color: 'var(--color-brand)', fontWeight: '600', textDecoration: 'none', marginTop: 'auto', display: 'inline-block', fontSize: '0.9rem' }}>
                View Concrete Grades →
              </Link>
            </div>

            <div className="vm-card reveal delay-3" style={{ background: 'var(--color-bg-card)' }}>
              <h3 style={{ color: 'var(--color-brand)' }}>Interactive Estimator</h3>
              <p>Use our real-time concrete volume mix calculator to estimate exact structural volume and required transit mixer loads before placing orders.</p>
              <Link to="/calculator" style={{ color: 'var(--color-brand)', fontWeight: '600', textDecoration: 'none', marginTop: 'auto', display: 'inline-block', fontSize: '0.9rem' }}>
                Open Calculator →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Clients Section */}
      <section id="clients" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Our <span>Trusted Clients</span></h2>
            <p>We are proud to serve leading builders, developers, and structural engineering firms across Chennai.</p>
          </div>
          <div className="clients-grid">
            {clientNames.map((client, idx) => (
              <div 
                key={idx} 
                className="client-chip reveal"
                style={{ transitionDelay: `${(idx % 15) * 0.05}s` }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
