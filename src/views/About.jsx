import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import pourImg from '../assets/real_site_mixers.webp';

export default function About() {
  useEffect(() => {
    document.title = "About Us | Micro ReadyMix Concrete (Chennai, Tiruvallur, Kanchipuram & Chengalpattu)";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "ISO 9001:2015 certified ready-mix concrete manufacturer operating Unit I in Poonamallee and Unit II in Mambakkam, serving Chennai, Tiruvallur, Kanchipuram, and Chengalpattu Districts.");
    }
  }, []);

  return (
    <section id="about" style={{ background: 'var(--color-bg-main)', position: 'relative' }}>
      {/* Background Vector Blur */}
      <div className="vector-glow vector-glow-orange" style={{ bottom: '10%', right: '5%' }} />
      <div className="vector-grid-crosshair" style={{ top: '20%', right: '10%' }} />

      <div className="container">
        <div className="section-title reveal">
          <h2>About <span>Micro ReadyMix</span></h2>
          <p>Delivering structural excellence and timely project completion since September 2021.</p>
        </div>

        <div className="about-intro-grid">
          <div className="about-desc reveal-left">
            <p>
              Micro ReadyMix Concrete is engaged in the manufacturing and supply of high-performance ready-mix concrete in Chennai. As an ISO 9001:2015 certified company, we stand among the best concrete solution providers in the region.
            </p>
            <p>
              Our operations combine advanced manufacturing technology, state-of-the-art laboratory testing, and stringent quality control practices at every stage. We serve residential, commercial, and massive infrastructure developments, building long-term relationships with clients through uncompromising quality standards.
            </p>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px' }}>
                <h4 style={{ color: 'var(--color-brand)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Quality Assured</h4>
                <p style={{ fontSize: '0.95rem' }}>Stringent quality control protocols from raw materials selection to final site delivery.</p>
              </div>
              <div style={{ flex: '1 1 200px' }}>
                <h4 style={{ color: 'var(--color-brand)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Expert Team</h4>
                <p style={{ fontSize: '0.95rem' }}>Experienced civil engineers and technical specialists dedicated to structural integrity.</p>
              </div>
            </div>
          </div>

          <div className="locations-box reveal-right">
            <h3>Strategic Locations</h3>
            <div className="location-item">
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--color-brand)' }}>•</span> Poonamallee Branch (Unit I)
              </h4>
              <p>Survey No: 183/1A, Sithukadu Village, Poonamallee Taluk, Chennai – 600076</p>
              <p style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>
                <strong>Phone:</strong> <a href="tel:+918925866400" style={{ color: 'var(--color-brand)', textDecoration: 'none', fontWeight: '600' }}>+91 89258 66400</a>
              </p>
              <p style={{ color: 'var(--color-text-main)', fontWeight: '600', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Covers: <Link to="/areas/chennai" style={{ color: '#2B4226' }}>Chennai North &amp; West</Link>, <Link to="/areas/tiruvallur" style={{ color: '#2B4226' }}>Tiruvallur District</Link> &amp; <Link to="/areas/kanchipuram" style={{ color: '#2B4226' }}>Kanchipuram (Sriperumbudur / Oragadam)</Link>
              </p>
            </div>
            <div className="location-item" style={{ marginTop: '1.5rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--color-brand)' }}>•</span> Mambakkam Branch (Unit II)
              </h4>
              <p>S.F. No: 280/1A, Medavakkam Main Road, Mambakkam, Vandalur Taluk, Chengalpattu District, Chennai - 600127</p>
              <p style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>
                <strong>Phone:</strong> <a href="tel:+918925866391" style={{ color: 'var(--color-brand)', textDecoration: 'none', fontWeight: '600' }}>+91 89258 66391</a>
              </p>
              <p style={{ color: 'var(--color-text-main)', fontWeight: '600', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Covers: <Link to="/areas/chengalpattu" style={{ color: '#2B4226' }}>Chengalpattu District (Tambaram, GST Rd &amp; OMR)</Link> &amp; <Link to="/areas/chennai" style={{ color: '#2B4226' }}>Chennai South &amp; East</Link>
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3.5rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div className="reveal-left" style={{ width: '100%', height: '380px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)' }}>
            <img src={pourImg} alt="Micro Concrete Transit Mixers at Chennai Project Site" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 75%' }} />
          </div>
          <div className="vision-mission-row reveal-right">
            <div className="vm-card">
              <h3>Our Vision</h3>
              <p>
                To provide quality services that exceed client expectations while contributing to safer, stronger, and more durable construction. Our focus is to provide a sustainable, high-quality, and diverse product offering with innovative, value-added solutions.
              </p>
            </div>
            <div className="vm-card">
              <h3>Our Mission</h3>
              <p>
                To build long-term relationships through exceptional service, innovation, and advanced technology in the ready-mix concrete industry. To be the premier provider of quality ready-mix concrete and related services while acting in the best interest of our employees, customers, and the community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
