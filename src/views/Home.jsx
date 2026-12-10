import React, { useState, useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { useQuoteModal } from '../context/QuoteModalContext';

const clientLogos = [
  { name: 'ACE Structural Engineering', src: '/client-logos/ace-structural-engineering.webp' },
  { name: 'Adhera Homes Pvt Ltd', src: '/client-logos/adhera-homes-pvt-ltd.webp' },
  { name: 'Adith Value Homes', src: '/client-logos/adith-value-homes.webp' },
  { name: 'Amudha Civil Construction', src: '/client-logos/amudha-civil-construction.webp' },
  { name: 'Anushh Builders', src: '/client-logos/anushh-builders.webp' },
  { name: 'Brick & Bolt', src: '/client-logos/brick-bolt.webp' },
  { name: 'BSM Construction', src: '/client-logos/bsm-construction.webp' },
  { name: 'Chakran', src: '/client-logos/chakran.webp' },
  { name: 'Chirakkal', src: '/client-logos/chirakkal.svg' },
  { name: 'Cubes Infrastructure', src: '/client-logos/cubes-infrastructure.webp' },
  { name: 'Deejos', src: '/client-logos/deejos.webp' },
  { name: 'Fairland Homes', src: '/client-logos/fairland-homes.webp' },
  { name: 'Falcon Constructions', src: '/client-logos/falcon-constructions.webp' },
  { name: 'Green Homes', src: '/client-logos/green-homes.webp' },
  { name: 'GV Builders & Developers', src: '/client-logos/gv-builders-developers.webp' },
  { name: 'Impact Homes', src: '/client-logos/impact-homes.webp' },
  { name: 'JN Infra Solutions', src: '/client-logos/jn-infra-solutions.webp' },
  { name: 'JSW One Homes', src: '/client-logos/jsw-one-homes.webp' },
  { name: 'Macc', src: '/client-logos/macc.webp' },
  { name: 'Madras Bricks', src: '/client-logos/madras-bricks.webp' },
  { name: 'Narain Promoters', src: '/client-logos/narain-promoters.webp' },
  { name: 'Patson', src: '/client-logos/patson.webp' },
  { name: 'Priya Construction', src: '/client-logos/priya-construction.webp' },
  { name: 'Royal Constructions', src: '/client-logos/royal-constructions.webp' },
  { name: 'Sai Shruthilaya Construction', src: '/client-logos/sai-shruthilaya-construction.webp' },
  { name: 'Sarvaam Constructions', src: '/client-logos/sarvaam-constructions.webp' },
  { name: 'Space Age Infra', src: '/client-logos/space-age-infra.webp' },
  { name: 'Sree Infrastructure', src: '/client-logos/sree-infrastructure.webp' },
  { name: 'Sree Sai Foundations', src: '/client-logos/sree-sai-foundations.webp' },
  { name: 'SSBC', src: '/client-logos/ssbc.webp' },
  { name: 'Surya Foundation', src: '/client-logos/surya-foundation.webp' },
  { name: 'TransGlobal', src: '/client-logos/transglobal.webp' },
  { name: 'Visalam Homes', src: '/client-logos/visalam-homes.webp' },
  { name: 'Vista', src: '/client-logos/vista.webp' },
  { name: 'VR Foundation', src: '/client-logos/vr-foundation.webp' }
];

export default function Home() {
  const { openQuoteModal } = useQuoteModal();
  const clientsSectionRef = useRef(null);
  const [clientsVisible, setClientsVisible] = useState(false);

  useEffect(() => {
    const el = clientsSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setClientsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      <section style={{ background: 'var(--color-bg-alt)', borderTop: '1px solid var(--color-border)' }}>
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
      <section style={{ background: 'var(--color-bg-alt)', borderTop: '1px solid var(--color-border)', position: 'relative' }}>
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

      {/* 4-District Regional & Industrial Supply Coverage (Local SEO Internal Hub) */}
      <section id="service-areas" style={{ background: 'var(--color-bg-alt)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Districts &amp; Industrial Corridors <span>We Supply</span></h2>
            <p>
              Dual automated batching plants at Poonamallee (Unit I) and Mambakkam (Unit II) delivering fresh, slump-controlled ready-mix concrete across all 4 Greater Chennai districts.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))', gap: '1.5rem' }}>
            {[
              {
                slug: 'chennai',
                badge: 'UNIT I & UNIT II',
                title: 'Chennai District',
                hubs: 'Anna Nagar, Porur, Guindy, Ambattur, Velachery, Adyar, Sholinganallur (OMR), ECR & Madhavaram.'
              },
              {
                slug: 'tiruvallur',
                badge: 'UNIT I • POONAMALLEE',
                title: 'Tiruvallur District',
                hubs: 'Avadi, Thirumazhisai, Pattabiram, Tiruvallur Town, Kakkalur SIPCOT, Red Hills, Mappedu & Gummidipoondi.'
              },
              {
                slug: 'kanchipuram',
                badge: 'UNIT I • NH-48 BELT',
                title: 'Kanchipuram District',
                hubs: 'Sriperumbudur SIPCOT, Oragadam Industrial Corridor, Irungattukottai, Sunguvarchatram, Kundrathur & Kanchipuram.'
              },
              {
                slug: 'chengalpattu',
                badge: 'UNIT II • MAMBAKKAM',
                title: 'Chengalpattu District',
                hubs: 'Tambaram, Vandalur, Guduvancheri, Maraimalai Nagar SIPCOT, Mahindra World City, Kelambakkam, Siruseri OMR & ECR.'
              }
            ].map((area, idx) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                className={`vm-card reveal delay-${idx + 1}`}
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: '#FFFFFF'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--color-brand)', letterSpacing: '1.2px', marginBottom: '0.45rem' }}>
                    {area.badge}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: '#2B4226', marginBottom: '0.55rem' }}>{area.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)', lineHeight: 1.55 }}>{area.hubs}</p>
                </div>
                <span style={{ marginTop: '1.1rem', fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-brand)' }}>
                  View {area.title.split(' ')[0]} RMC Supply →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: High-Impact Conversion CTA Banner */}
      <section style={{ borderTop: '1px solid var(--color-border)', padding: '5rem 0' }}>
        <div className="container">
          <div 
            className="reveal" 
            style={{ 
              background: '#2B4226', 
              border: '1px solid rgba(43, 66, 38, 0.35)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '3.5rem 2.5rem', 
              textAlign: 'center',
              boxShadow: '0 20px 45px rgba(43, 66, 38, 0.22)'
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#FFFFFF', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              Ready to Pour Strength into Your Next Project?
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'rgba(244, 248, 243, 0.88)', maxWidth: '750px', margin: '0 auto 2.5rem auto' }}>
              Prompt ready-mix concrete dispatch across Chennai, Tiruvallur, Kanchipuram (Sriperumbudur &amp; Oragadam), and Chengalpattu (Tambaram, GST Road &amp; OMR) Districts.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="cta-button"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
              >
                Request Instant Quote →
              </button>
              <a href="tel:+917550253167" className="btn-secondary btn-on-olive" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Enquiry: +91 75502 53167
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Clients Section */}
      <section id="clients" ref={clientsSectionRef} style={{ borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Our <span>Trusted Clients</span></h2>
            <p>We are proud to serve leading builders, developers, and structural engineering firms across Chennai.</p>
          </div>
          <div className={`clients-logo-grid ${clientsVisible ? 'is-visible' : ''}`}>
            {clientLogos.map((client, idx) => (
              <div
                key={client.src}
                className="client-logo-item"
                style={{ '--item-index': idx }}
              >
                <div className="client-logo-card" title={client.name}>
                  <img
                    src={client.src}
                    alt={`${client.name} Logo`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

