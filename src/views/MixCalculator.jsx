import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import designImg from '../assets/concrete_design.png';

const structuralGrades = {
  slab: { name: 'Slab / Flooring', grade: 'M20', rec: 'M20 or M25' },
  column: { name: 'Columns / Pillars', grade: 'M25', rec: 'M25 or M30' },
  beam: { name: 'Beams / Lintels', grade: 'M25', rec: 'M25' },
  foundation: { name: 'Foundation / Footings', grade: 'M25', rec: 'M25 or M30 (RCC) or M10/M15 (P PCC Base)' }
};

export default function MixCalculator() {
  const navigate = useNavigate();
  const [structureType, setStructureType] = useState('slab');
  const [length, setLength] = useState(10);
  const [width, setWidth] = useState(5);
  const [thickness, setThickness] = useState(15); // in cm
  const [waste, setWaste] = useState(5); // %
  const [volume, setVolume] = useState(0);
  const [truckloads, setTruckloads] = useState(0);

  useEffect(() => {
    document.title = "Ready-Mix Concrete Volume Calculator | Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Calculate required concrete volume in cubic meters (Cu.m) and estimate transit mixer loads for slabs, columns, beams, or foundations in Chennai.");
    }
  }, []);

  useEffect(() => {
    const thicknessMeters = thickness / 100;
    let baseVolume = length * width * thicknessMeters;
    const totalVolume = baseVolume * (1 + waste / 100);
    setVolume(parseFloat(totalVolume.toFixed(2)));
    
    const trucks = totalVolume / 7;
    setTruckloads(parseFloat(Math.ceil(trucks)));
  }, [structureType, length, width, thickness, waste]);

  const handleOrderRedirect = () => {
    navigate('/contact', {
      state: {
        volume,
        grade: structuralGrades[structureType].grade,
        notes: `Calculated using Mix Calculator: ${structuralGrades[structureType].name} (${length}m x ${width}m x ${thickness}cm) with ${waste}% waste factor.`
      }
    });
  };

  return (
    <section id="calculator" style={{ background: 'rgba(17, 19, 23, 0.4)', position: 'relative' }}>
      <div className="vector-glow vector-glow-orange" style={{ top: '10%', right: '15%' }} />

      <div className="container">
        <div className="section-title reveal">
          <h2>Concrete <span>Mix Calculator</span></h2>
          <p>Quickly estimate the volume of ready-mix concrete required for your structure. Add your dimensions and send the estimate directly to our team.</p>
        </div>

        <div className="calculator-box reveal">
          <div className="calc-grid">
            <div className="calc-inputs reveal-left delay-1">
              <div className="calc-input-group">
                <label>Structure Type</label>
                <select 
                  value={structureType} 
                  onChange={(e) => setStructureType(e.target.value)}
                  style={{ background: 'var(--color-bg-main)', border: '1px solid var(--color-border)', color: 'var(--color-text-main)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', outline: 'none' }}
                >
                  <option value="slab">Slab / Flooring</option>
                  <option value="column">Columns / Pillars</option>
                  <option value="beam">Beams / Structural Lintels</option>
                  <option value="foundation">Foundation / Footing</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="calc-input-group">
                  <label>Length</label>
                  <div className="calc-input-row">
                    <input 
                      type="number" 
                      min="0.1" 
                      step="0.1"
                      value={length} 
                      onChange={(e) => setLength(parseFloat(e.target.value) || 0)} 
                    />
                    <span className="calc-unit">meters</span>
                  </div>
                </div>

                <div className="calc-input-group">
                  <label>Width</label>
                  <div className="calc-input-row">
                    <input 
                      type="number" 
                      min="0.1" 
                      step="0.1"
                      value={width} 
                      onChange={(e) => setWidth(parseFloat(e.target.value) || 0)} 
                    />
                    <span className="calc-unit">meters</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="calc-input-group">
                  <label>Thickness / Depth</label>
                  <div className="calc-input-row">
                    <input 
                      type="number" 
                      min="1" 
                      step="1"
                      value={thickness} 
                      onChange={(e) => setThickness(parseFloat(e.target.value) || 0)} 
                    />
                    <span className="calc-unit">cm</span>
                  </div>
                </div>

                <div className="calc-input-group">
                  <label>Waste Margin</label>
                  <div className="calc-input-row">
                    <input 
                      type="number" 
                      min="0" 
                      max="30"
                      value={waste} 
                      onChange={(e) => setWaste(parseFloat(e.target.value) || 0)} 
                    />
                    <span className="calc-unit">%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="calc-result-box reveal-right delay-2">
              <h4>Estimated Volume</h4>
              <div className="calc-result-value">{volume}</div>
              <div className="calc-result-desc">Cubic Meters (Cu.m) Required</div>
              
              <div style={{ width: '100%', borderTop: '1px solid var(--color-border)', margin: '1rem 0', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-sub)' }}>Est. Transit Mixer Loads:</span>
                  <span style={{ fontWeight: '600', color: 'var(--color-brand)' }}>~ {truckloads} Truck(s)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-text-sub)' }}>Recommended Grade:</span>
                  <span style={{ fontWeight: '600', color: 'var(--color-brand)' }}>{structuralGrades[structureType].rec}</span>
                </div>
              </div>

              <button 
                className="cta-button" 
                style={{ width: '100%', marginTop: '1rem' }}
                onClick={handleOrderRedirect}
              >
                Send Order Enquiry
              </button>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginTop: '4rem' }} className="reveal">
          <div style={{ width: '100%', height: '350px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)' }}>
            <img src={designImg} alt="Concrete mix structural design" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-brand)', fontSize: '1.5rem', marginBottom: '1rem' }}>Estimating Structural Mixes</h3>
            <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem' }}>Different structural members require specific concrete grades to withstand load and environmental demands. Standard slabs typically use M20 grade, while high-stress load-bearing columns and deep foundations require M25 or M30 grades to guarantee safety margins.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                <span><strong>Slabs &amp; Beams:</strong> 10cm - 15cm thickness (M20/M25)</span>
                <span style={{ color: 'var(--color-brand)', fontWeight: '600' }}>Standard</span>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                <span><strong>Columns &amp; Slabs (Heavy Load):</strong> M25 / M30</span>
                <span style={{ color: 'var(--color-brand)', fontWeight: '600' }}>Premium RCC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
