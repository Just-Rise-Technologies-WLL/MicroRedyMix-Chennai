import React, { useEffect } from 'react';
import fleetImg from '../assets/real_fleet_yard.webp';
import plantImg from '../assets/real_batching_plant.webp';
import rampImg from '../assets/real_jcb_ramp.webp';
import pumpingImg from '../assets/real_site_pumping.webp';
import aggregateImg from '../assets/real_aggregate_bays.webp';

const galleryItems = [
  {
    src: plantImg,
    title: 'Automated Schwing Stetter Batching Plant',
    desc: 'High-precision computerized twin-silo & screw-conveyor batching assembly.'
  },
  {
    src: rampImg,
    title: 'Covered Aggregate Hoppers & Loading Ramp',
    desc: 'Weather-protected 4-bin aggregate storage bays with dedicated JCB loading ramp.'
  },
  {
    src: pumpingImg,
    title: 'High-Reach Concrete Line Pumping',
    desc: 'Stationary line pumps & vertical pipelines delivering seamless multi-storey slab pours.'
  },
  {
    src: aggregateImg,
    title: 'Segregated Aggregate & M-Sand Bays',
    desc: 'Partitioned storage bays ensuring zero cross-contamination of graded 20mm/12mm stone and M-Sand.'
  }
];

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
          <div style={{ width: '100%', height: '380px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)' }}>
            <img src={fleetImg} alt="Micro ReadyMix Concrete Ashok Leyland Transit Mixer Fleet" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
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

        {/* Live Plant & On-Site Operations Gallery */}
        <div style={{ marginTop: '5rem' }}>
          <div className="section-title reveal" style={{ marginBottom: '2.5rem' }}>
            <h2>Plant &amp; Site <span>Operations Gallery</span></h2>
            <p>Inside our automated batching facilities, raw material storage bays, and active concrete pumping sites across Chennai.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.75rem' }}>
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="infra-card reveal"
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', transitionDelay: `${idx * 0.08}s` }}
              >
                <div style={{ width: '100%', height: '215px', overflow: 'hidden' }}>
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '1.35rem 1.5rem' }}>
                  <h4 style={{ color: 'var(--color-text-main)', fontSize: '1.08rem', marginBottom: '0.4rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
