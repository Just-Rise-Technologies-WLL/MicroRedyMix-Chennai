import React, { useState, useEffect } from 'react';
import structureImg from '../assets/real_site_pumping.webp';

const gradeDescriptions = {
  'M7.5': 'Used for levelling courses, mud mats, bedding, and non-structural fill operations.',
  'M10': 'Ideal for plain cement concrete (PCC) foundations, pathways, and non-structural components.',
  'M15': 'Commonly used for flooring, pathways, minor domestic footings, and boundary wall bases.',
  'M20': 'Standard residential grade used for reinforced concrete slabs, beams, columns, and staircases.',
  'M25': 'Premium residential and light commercial grade for high-durability slabs, columns, and foundations.',
  'M30': 'Used for commercial building slabs, heavy-duty floorings, precast members, and retaining walls.',
  'M35': 'Suitable for commercial buildings, heavy columns, bridge girders, water tanks, and piling.',
  'M40': 'High-performance grade for high-rise commercial structures, pre-stressed slabs, and heavy foundations.',
  'M45': 'Industrial grade for high-stress infrastructure, heavy machinery foundations, and marine concrete.',
  'M50': 'Heavy-duty infrastructure grade for runway pavements, major bridge structures, and flyover piers.',
  'M60': 'Ultra-high strength concrete for skyscraper load-bearing columns and specialized military/civil engineering.',
  'M90': 'Specialized maximum-durability mix designed for hyper-load skyscrapers and nuclear shield structures.'
};

const specializedSolutions = [
  { title: 'Plain Cement Concrete (PCC)', desc: 'Unreinforced concrete used for foundations, beddings, and sub-bases to provide a level surface.' },
  { title: 'Reinforced Cement Concrete (RCC)', desc: 'Concrete embedded with steel reinforcing bars for high tensile strength in structural beams, columns, and slabs.' },
  { title: 'Steel Fibre Reinforced Concrete', desc: 'Embedded with structural steel fibres to increase tensile strength, control cracking, and resist heavy impact.' },
  { title: 'Self-Compacting Concrete (SCC)', desc: 'High-flowability mix that settles into dense reinforcement grids under its own weight without mechanical vibration.' },
  { title: 'Lightweight Concrete', desc: 'Formulated with low-density aggregates to reduce structural weight, providing thermal and acoustic insulation.' },
  { title: 'High-Density Concrete', desc: 'Heavy-weight concrete utilizing heavy aggregates, primary for radiation shielding in hospitals and nuclear facilities.' },
  { title: 'Stamped / Decorative Concrete', desc: 'Patterned or colored concrete texturing resembling brick, slate, stone, or tile for high-end driveways and decks.' },
  { title: 'Temperature-Controlled Concrete', desc: 'Maintained at strict thermal limits during mixing and curing, preventing thermal cracking in mass pours.' },
  { title: 'Rapid-Set Concrete', desc: 'Formulated with accelerators to gain structural strength rapidly, minimizing downtime in road or runway repairs.' },
  { title: 'Air-Entrained Concrete', desc: 'Contains microscopic air bubbles to improve workability and resistance to harsh weather scaling.' },
  { title: 'Shotcrete Concrete', desc: 'Concrete projected at high velocity onto surfaces, ideal for tunnels, slope stabilization, and freeform pools.' },
  { title: 'High-Performance Concrete (HPC)', desc: 'Engineered mixes maximizing durability, ease of placement, and early strength gain for specialized project demands.' }
];

export default function Products() {
  const [selectedGrade, setSelectedGrade] = useState('M25');

  useEffect(() => {
    document.title = "Ready-Mix Concrete Grades & Solutions | Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Explore our range of concrete grades from standard M7.5 to high-strength M90, alongside specialized mixes (PCC, RCC, self-compacting, and shotcrete).");
    }
  }, []);

  return (
    <section id="products" style={{ position: 'relative' }}>
      <div className="vector-glow vector-glow-rust" style={{ top: '15%', left: '10%' }} />

      <div className="container products-layout">
        <div className="section-title reveal">
          <h2>Grades &amp; <span>Concrete Solutions</span></h2>
          <p>We manufacture a wide spectrum of reinforced and specialized concrete mixes engineered to meet specific strength and durability requirements.</p>
        </div>

        {/* Standard Concrete Grades */}
        <div className="grade-box reveal">
          <h3>Standard Concrete Grades</h3>
          <div className="grades-grid">
            <div className="reveal-left delay-1">
              <div className="grade-category">
                <h4>Normal Grades (Residential / General)</h4>
                <div className="grade-chips">
                  {['M7.5', 'M10', 'M15', 'M20', 'M25'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGrade(g)}
                      className={`grade-chip ${selectedGrade === g ? 'active' : ''}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grade-category" style={{ marginTop: '1.5rem' }}>
                <h4>High Grades (Commercial / Infrastructure)</h4>
                <div className="grade-chips">
                  {['M30', 'M35', 'M40', 'M45', 'M50', 'M60', 'M90'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGrade(g)}
                      className={`grade-chip ${selectedGrade === g ? 'active' : ''}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal-right delay-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ background: 'var(--color-olive-deep)', border: '1px solid rgba(45, 82, 51, 0.4)', borderRadius: 'var(--radius-md)', padding: '2rem', color: '#FFFFFF', boxShadow: 'var(--shadow-md)' }}>
                <h4 style={{ color: 'var(--color-brand-light)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>
                  Grade {selectedGrade}
                </h4>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(244, 248, 243, 0.9)' }}>
                  {gradeDescriptions[selectedGrade]}
                </p>
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.16)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'rgba(244, 248, 243, 0.88)' }}>
                  <span>Char/Mix Code: <strong style={{ color: '#FFFFFF' }}>{selectedGrade}</strong></span>
                  <span>Strength: <strong style={{ color: 'var(--color-brand-light)' }}>{selectedGrade.replace('M', '')} N/mm² (28 days)</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specialized Solutions */}
        <div>
          <h3 className="reveal" style={{ textAlign: 'center', fontSize: '1.8rem', marginBottom: '2.5rem', fontFamily: 'var(--font-heading)' }}>
            Specialized Concrete Solutions
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'start' }} className="reveal">
            <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ width: '100%', height: '400px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)' }}>
                <img src={structureImg} alt="Micro Concrete on-site line pumping and high-rise slab pour in Chennai" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)' }}>
                <h4 style={{ color: 'var(--color-brand)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Custom Formulations Available</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-sub)', margin: 0 }}>Our laboratories design custom concrete mixes to meet architectural aesthetics, self-compacting flows, or high-early strength parameters. Talk to our technical specialists for advice.</p>
              </div>
            </div>
            <div className="specialized-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', flex: 1 }}>
              {specializedSolutions.map((sol, index) => (
                <div key={index} className="spec-card reveal" style={{ transitionDelay: `${(index % 6) * 0.05}s` }}>
                  <h4>{sol.title}</h4>
                  <p>{sol.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
