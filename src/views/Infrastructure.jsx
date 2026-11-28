import React, { useEffect } from 'react';
import fleetImg from '../assets/concrete_fleet.webp';

export default function Infrastructure() {
  useEffect(() => {
    document.title = "Advanced Manufacturing Infrastructure & Fleet | Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Details of our state-of-the-art Schwing Stetter concrete batching plants, 18 transit mixers with GPS tracking, and vertical pumping lines up to 400m in Chennai.");
    }
  }, []);

  return (
    <section id="infrastructure" style={{ position: 'relative' }}>
      <div className="vector-glow vector-glow-rust" style={{ bottom: '10%', left: '10%' }} />

      <div className="container">
        <div className="section-title reveal">
          <h2>Our <span>Infrastructure &amp; Fleet</span></h2>
          <p>Equipped with advanced technology and logistics to ensure continuous, high-volume, and high-precision concrete deliveries across Chennai.</p>
        </div>

        <div className="infra-grid">
          <div className="infra-card reveal delay-1">
            <h3>Batching Plants</h3>
            <ul className="infra-specs-list">
              <li>
                <span>Plant Brand</span>
                <span>Schwing Stetter India</span>
              </li>
              <li>
                <span>Model Type</span>
                <span>MI-T (Latest Model)</span>
              </li>
              <li>
                <span>Automation Level</span>
                <span>Fully Automatic Software Controlled</span>
              </li>
              <li>
                <span>Production Capacity</span>
                <span>60 Cubic Meters / Hour (both plants)</span>
              </li>
            </ul>
          </div>

          <div className="infra-card reveal delay-2">
            <h3>Transit Mixers</h3>
            <ul className="infra-specs-list">
              <li>
                <span>Total Active Fleet</span>
                <span>18 Transit Mixers</span>
              </li>
              <li>
                <span>Mixer Capacities</span>
                <span>6 Cu.m, 7 Cu.m, 8 Cu.m &amp; 10 Cu.m</span>
              </li>
              <li>
                <span>Real-Time Tracking</span>
                <span>GPS Equipped (8 &amp; 10 Cu.m mixers)</span>
              </li>
              <li>
                <span>Delivery Control</span>
                <span>Optimized route fleet scheduling</span>
              </li>
            </ul>
          </div>

          <div className="infra-card reveal delay-3">
            <h3>High-Powered Pumps</h3>
            <ul className="infra-specs-list">
              <li>
                <span>Pump Technology</span>
                <span>Schwing Stetter Concrete Line Pumps</span>
              </li>
              <li>
                <span>Pump Models</span>
                <span>Models 1800, 1400, and 1420</span>
              </li>
              <li>
                <span>Vertical/Horizontal Reach</span>
                <span>Pumping distance up to 400 meters</span>
              </li>
              <li>
                <span>Setup Efficiency</span>
                <span>Quick pipeline coupling and setup</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginTop: '4rem' }} className="reveal">
          <div style={{ width: '100%', height: '350px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)' }}>
            <img src={fleetImg} alt="Micro ReadyMix Concrete Transit Mixer Fleet" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="infra-stats-grid" style={{ gridTemplateColumns: '1fr', gap: '1.5rem', width: '100%' }}>
            <div className="infra-stat-box">
              <div className="infra-stat-value">60+</div>
              <div className="infra-stat-label">Cu.m / Hour Production</div>
            </div>
            <div className="infra-stat-box">
              <div className="infra-stat-value">1.5L+</div>
              <div className="infra-stat-label">Total Cu.m Supplied in Chennai</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
