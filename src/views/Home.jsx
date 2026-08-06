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
      {/* Hero Scrollytelling Section */}
      <Hero />

      {/* Feature Teasers Section */}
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

      {/* NEW SECTION 1: Performance Pillars & Metrics */}
      <section style={{ borderTop: '1px solid var(--color-border)', position: 'relative' }}>
        <div className="vector-glow vector-glow-orange" style={{ top: '20%', left: '5%' }} />
        <div className="container">
          <div className="section-title reveal">
            <h2>Why Leading Builders Choose <span>Micro ReadyMix</span></h2>
            <p>ISO 9001:2015 certified concrete manufacturing backed by automated technology and rigorous lab testing.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            <div className="vm-card reveal delay-1" style={{ background: 'var(--color-bg-card)', borderLeft: '3px solid var(--color-brand)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
                <path d="M2 20h20" />
                <path d="M20 20V8l-6 4V8l-6 4V4H2v16" />
              </svg>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>Dual Batching Plants</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-sub)' }}>
                Fully automated twin Stetter batching plants producing 120 m³/hr in Poonamallee and Mambakkam.
              </p>
            </div>

            <div className="vm-card reveal delay-2" style={{ background: 'var(--color-bg-card)', borderLeft: '3px solid var(--color-brand)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>18 Transit Mixers Fleet</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-sub)' }}>
                Active GPS-monitored mixer fleet guaranteeing rapid site delivery with zero slump loss during transit.
              </p>
            </div>

            <div className="vm-card reveal delay-3" style={{ background: 'var(--color-bg-card)', borderLeft: '3px solid var(--color-brand)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>IS-Certified Lab</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-sub)' }}>
                In-house concrete testing laboratory offering official 7-day and 28-day compression test certificates.
              </p>
            </div>

            <div className="vm-card reveal delay-4" style={{ background: 'var(--color-bg-card)', borderLeft: '3px solid var(--color-brand)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>Custom Formulations</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-sub)' }}>
                Customized M10–M50 grades, Self-Compacting Concrete (SCC), and fiber-reinforced mix designs.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/products" className="cta-button" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
              Explore Concrete Grades &amp; Formulations →
            </Link>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: 4-Step Structural Pour Workflow */}
      <section style={{ background: 'rgba(29, 32, 38, 0.3)', borderTop: '1px solid var(--color-border)', position: 'relative' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>4-Step <span>Concrete Supply Process</span></h2>
            <p>From initial volume calculation to lab strength certification, our streamlined workflow ensures zero site delay.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
            <div className="vm-card reveal delay-1" style={{ background: 'var(--color-bg-card)', position: 'relative' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--color-brand)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                STEP 01
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Volume Estimation</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)' }}>
                Calculate exact structural concrete volume using our real-time Mix Volume Estimator tool.
              </p>
            </div>

            <div className="vm-card reveal delay-2" style={{ background: 'var(--color-bg-card)', position: 'relative' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--color-brand)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                STEP 02
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Grade Selection</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)' }}>
                Select target compressive strength grade (M20, M25, M30, M40) tailored for slabs, beams, or columns.
              </p>
            </div>

            <div className="vm-card reveal delay-3" style={{ background: 'var(--color-bg-card)', position: 'relative' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--color-brand)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                STEP 03
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Automated Dispatch</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)' }}>
                Computerized batch mixing and GPS-tracked transit mixer delivery directly to your project site.
              </p>
            </div>

            <div className="vm-card reveal delay-4" style={{ background: 'var(--color-bg-card)', position: 'relative' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--color-brand)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                STEP 04
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>Strength Certification</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)' }}>
                Receive official laboratory compression test reports verifying 7-day and 28-day structural strength.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/calculator" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Open Mix Volume Estimator →
            </Link>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: High-Impact Conversion CTA Banner */}
      <section style={{ borderTop: '1px solid var(--color-border)', padding: '5rem 0' }}>
        <div className="container">
          <div 
            className="reveal" 
            style={{ 
              background: 'linear-gradient(135deg, rgba(29, 32, 38, 0.95) 0%, rgba(230, 92, 0, 0.15) 100%)', 
              border: '1px solid rgba(230, 92, 0, 0.4)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '3.5rem 2.5rem', 
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--color-text-main)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              Ready to Pour Strength into Your Next Project?
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-sub)', maxWidth: '750px', margin: '0 auto 2.5rem auto' }}>
              Prompt ready-mix concrete dispatch across Poonamallee, Mambakkam, OMR, Porur, Tambaram, Anna Nagar, and all Chennai regions.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="cta-button" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
                Request Instant Quote →
              </Link>
              <a href="tel:+918220796037" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Dispatch: +91 82207 96037
              </a>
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

