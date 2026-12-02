import React, { useState, useEffect, useMemo } from 'react';
import designImg from '../assets/real_testing_lab.webp';
import { useQuoteModal } from '../context/QuoteModalContext';

const UNIT_TO_METERS = {
  m: 1,
  cm: 0.01,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144
};

const UNIT_OPTIONS = [
  { value: 'm', label: 'meters (m)' },
  { value: 'cm', label: 'cm' },
  { value: 'ft', label: 'feet (ft)' },
  { value: 'in', label: 'inches (in)' },
  { value: 'yd', label: 'yards (yd)' }
];

const SHAPE_CONFIGS = {
  slab: {
    id: 'slab',
    tabLabel: 'Slabs / Footings / Walls',
    title: 'Slabs, Square Footings, Beams, or Walls',
    grade: 'M20',
    rec: 'M20 or M25 (RCC) / M10–M15 (PCC)',
    desc: 'Rectangular pads, floor slabs, beams, lintels, square footings, and retaining walls.',
    presets: [
      { label: '5" Roof Slab (30×20 ft)', values: { length: 30, lengthUnit: 'ft', width: 20, widthUnit: 'ft', thickness: 5, thicknessUnit: 'in' }, qty: 1 },
      { label: '6" Industrial Floor (10×8 m)', values: { length: 10, lengthUnit: 'm', width: 8, widthUnit: 'm', thickness: 15, thicknessUnit: 'cm' }, qty: 1 },
      { label: 'Square Footing (5×5×1.5 ft × 8)', values: { length: 5, lengthUnit: 'ft', width: 5, widthUnit: 'ft', thickness: 1.5, thicknessUnit: 'ft' }, qty: 8 }
    ]
  },
  column: {
    id: 'column',
    tabLabel: 'Hole / Round Column',
    title: 'Hole, Column, or Round Pile Footings',
    grade: 'M25',
    rec: 'M25 or M30 (Columns & Piles)',
    desc: 'Cylindrical pillars, bored cast-in-situ piles, post holes, and round piers.',
    presets: [
      { label: '12" Pillar × 6 nos', values: { diameter: 12, diameterUnit: 'in', height: 10, heightUnit: 'ft' }, qty: 6 },
      { label: '450mm Pile (10m deep)', values: { diameter: 45, diameterUnit: 'cm', height: 10, heightUnit: 'm' }, qty: 4 },
      { label: '600mm Bridge Pier', values: { diameter: 60, diameterUnit: 'cm', height: 6, heightUnit: 'm' }, qty: 2 }
    ]
  },
  tube: {
    id: 'tube',
    tabLabel: 'Circular Slab / Tube',
    title: 'Circular Slab or Hollow Tube / Ring',
    grade: 'M25',
    rec: 'M25 or M30',
    desc: 'Circular pads, well steining rings, hollow concrete tubes, and annular foundations.',
    presets: [
      { label: 'Well Ring (2.5m OD / 2.0m ID)', values: { outerDia: 2.5, outerDiaUnit: 'm', innerDia: 2.0, innerDiaUnit: 'm', height: 3, heightUnit: 'm' }, qty: 1 },
      { label: 'Solid Circular Pad (4m Dia)', values: { outerDia: 4, outerDiaUnit: 'm', innerDia: 0, innerDiaUnit: 'm', height: 20, heightUnit: 'cm' }, qty: 1 }
    ]
  },
  curb: {
    id: 'curb',
    tabLabel: 'Curb & Gutter',
    title: 'Curb and Gutter Barrier',
    grade: 'M20',
    rec: 'M20 or M25',
    desc: 'Roadside kerbs, stormwater gutter pans, median barriers, and driveway edging.',
    presets: [
      { label: 'Standard Road Kerb (50m)', values: { curbDepth: 15, curbDepthUnit: 'cm', gutterWidth: 30, gutterWidthUnit: 'cm', curbHeight: 15, curbHeightUnit: 'cm', flagThickness: 15, flagThicknessUnit: 'cm', length: 50, lengthUnit: 'm' }, qty: 1 },
      { label: 'Driveway Edging (100 ft)', values: { curbDepth: 6, curbDepthUnit: 'in', gutterWidth: 12, gutterWidthUnit: 'in', curbHeight: 6, curbHeightUnit: 'in', flagThickness: 5, flagThicknessUnit: 'in', length: 100, lengthUnit: 'ft' }, qty: 1 }
    ]
  },
  stairs: {
    id: 'stairs',
    tabLabel: 'Stairs',
    title: 'Solid Concrete Staircase & Landing',
    grade: 'M25',
    rec: 'M20 or M25',
    desc: 'Cast-in-situ solid steps with risers, treads (run), and top landing platform.',
    presets: [
      { label: '10-Step Residential (4 ft wide)', values: { run: 10, runUnit: 'in', rise: 6, riseUnit: 'in', width: 4, widthUnit: 'ft', platformDepth: 4, platformDepthUnit: 'ft', steps: 10 }, qty: 1 },
      { label: '18-Step Commercial (1.5m wide)', values: { run: 30, runUnit: 'cm', rise: 15, riseUnit: 'cm', width: 1.5, widthUnit: 'm', platformDepth: 1.5, platformDepthUnit: 'm', steps: 18 }, qty: 1 }
    ]
  }
};

function toMeters(value, unit) {
  const num = parseFloat(value);
  if (Number.isNaN(num) || num < 0) return 0;
  return num * (UNIT_TO_METERS[unit] || 1);
}

function ShapeDiagram({ shape }) {
  const strokeBrand = 'var(--color-brand)';
  const strokeSub = 'rgba(255, 255, 255, 0.45)';
  const textFill = 'var(--color-brand-light)';

  if (shape === 'slab') {
    return (
      <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
        <polygon points="40,42 150,18 225,48 115,72" fill="rgba(255,167,38,0.12)" stroke={strokeBrand} strokeWidth="1.8" />
        <polygon points="40,42 115,72 115,98 40,68" fill="rgba(255,167,38,0.06)" stroke={strokeBrand} strokeWidth="1.5" />
        <polygon points="115,72 225,48 225,74 115,98" fill="rgba(255,167,38,0.18)" stroke={strokeBrand} strokeWidth="1.8" />
        <line x1="35" y1="80" x2="110" y2="110" stroke={strokeSub} strokeDasharray="3 3" />
        <text x="54" y="110" fill={textFill} fontSize="11" fontWeight="600">Width (w)</text>
        <text x="162" y="100" fill={textFill} fontSize="11" fontWeight="600">Length (l)</text>
        <text x="230" y="65" fill={textFill} fontSize="11" fontWeight="600">h</text>
      </svg>
    );
  }

  if (shape === 'column') {
    return (
      <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
        <ellipse cx="130" cy="28" rx="50" ry="15" fill="rgba(255,167,38,0.18)" stroke={strokeBrand} strokeWidth="1.8" />
        <path d="M80,28 L80,92 A50,15 0 0,0 180,92 L180,28" fill="rgba(255,167,38,0.09)" stroke={strokeBrand} strokeWidth="1.8" />
        <ellipse cx="130" cy="92" rx="50" ry="15" fill="none" stroke={strokeSub} strokeDasharray="4 3" />
        <line x1="80" y1="28" x2="180" y2="28" stroke={strokeSub} strokeDasharray="3 3" />
        <text x="100" y="23" fill={textFill} fontSize="11" fontWeight="600">Diameter (d)</text>
        <text x="188" y="65" fill={textFill} fontSize="11" fontWeight="600">Height (h)</text>
      </svg>
    );
  }

  if (shape === 'tube') {
    return (
      <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
        <ellipse cx="130" cy="30" rx="58" ry="17" fill="rgba(255,167,38,0.16)" stroke={strokeBrand} strokeWidth="1.8" />
        <ellipse cx="130" cy="30" rx="28" ry="8.5" fill="var(--color-bg-main)" stroke={strokeBrand} strokeWidth="1.5" />
        <path d="M72,30 L72,92 A58,17 0 0,0 188,92 L188,30" fill="rgba(255,167,38,0.08)" stroke={strokeBrand} strokeWidth="1.8" />
        <line x1="102" y1="30" x2="102" y2="92" stroke={strokeSub} strokeDasharray="3 3" />
        <line x1="158" y1="30" x2="158" y2="92" stroke={strokeSub} strokeDasharray="3 3" />
        <text x="95" y="15" fill={textFill} fontSize="10.5" fontWeight="600">Outer d₁ / Inner d₂</text>
        <text x="194" y="65" fill={textFill} fontSize="11" fontWeight="600">Height (h)</text>
      </svg>
    );
  }

  if (shape === 'curb') {
    return (
      <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
        <polygon points="55,22 95,22 95,66 185,66 185,95 55,95" fill="rgba(255,167,38,0.15)" stroke={strokeBrand} strokeWidth="1.8" />
        <line x1="95" y1="22" x2="125" y2="10" stroke={strokeSub} strokeDasharray="3 3" />
        <line x1="185" y1="66" x2="215" y2="54" stroke={strokeSub} strokeDasharray="3 3" />
        <line x1="185" y1="95" x2="215" y2="83" stroke={strokeSub} strokeDasharray="3 3" />
        <text x="50" y="17" fill={textFill} fontSize="10" fontWeight="600">Curb Depth</text>
        <text x="102" y="48" fill={textFill} fontSize="10" fontWeight="600">Curb Ht</text>
        <text x="115" y="62" fill={textFill} fontSize="10" fontWeight="600">Gutter Width</text>
        <text x="190" y="88" fill={textFill} fontSize="10" fontWeight="600">Flag</text>
        <text x="95" y="114" fill={textFill} fontSize="10.5" fontWeight="600">Length (l)</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
      <polygon
        points="45,98 45,78 80,78 80,58 115,58 115,38 150,38 150,22 210,22 210,98"
        fill="rgba(255,167,38,0.15)"
        stroke={strokeBrand}
        strokeWidth="1.8"
      />
      <text x="48" y="72" fill={textFill} fontSize="10" fontWeight="600">Run</text>
      <text x="18" y="91" fill={textFill} fontSize="10" fontWeight="600">Rise</text>
      <text x="152" y="16" fill={textFill} fontSize="10" fontWeight="600">Platform Depth</text>
      <text x="102" y="114" fill={textFill} fontSize="10.5" fontWeight="600">Width (w) × Steps</text>
    </svg>
  );
}

function DimensionField({ label, value, onValueChange, unit, onUnitChange, min = '0', step = 'any' }) {
  return (
    <div className="calc-input-group">
      <label>{label}</label>
      <div className="calc-dimension-combo">
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
        />
        <select value={unit} onChange={(e) => onUnitChange(e.target.value)} aria-label={`${label} unit`}>
          {UNIT_OPTIONS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function MixCalculator() {
  const { openQuoteModal } = useQuoteModal();

  const [activeShape, setActiveShape] = useState('slab');
  const [waste, setWaste] = useState(5);
  const [quantity, setQuantity] = useState(1);
  const [projectItems, setProjectItems] = useState([]);

  // 1. Slab / Square Footing / Wall
  const [slab, setSlab] = useState({
    length: 10, lengthUnit: 'm',
    width: 5, widthUnit: 'm',
    thickness: 15, thicknessUnit: 'cm'
  });

  // 2. Hole / Column / Round Footings
  const [column, setColumn] = useState({
    diameter: 45, diameterUnit: 'cm',
    height: 3, heightUnit: 'm'
  });

  // 3. Circular Slab or Tube
  const [tube, setTube] = useState({
    outerDia: 2.5, outerDiaUnit: 'm',
    innerDia: 1.5, innerDiaUnit: 'm',
    height: 2, heightUnit: 'm'
  });

  // 4. Curb & Gutter Barrier
  const [curb, setCurb] = useState({
    curbDepth: 15, curbDepthUnit: 'cm',
    gutterWidth: 30, gutterWidthUnit: 'cm',
    curbHeight: 15, curbHeightUnit: 'cm',
    flagThickness: 15, flagThicknessUnit: 'cm',
    length: 20, lengthUnit: 'm'
  });

  // 5. Stairs
  const [stairs, setStairs] = useState({
    run: 30, runUnit: 'cm',
    rise: 15, riseUnit: 'cm',
    width: 1.2, widthUnit: 'm',
    platformDepth: 1.2, platformDepthUnit: 'm',
    steps: 10
  });

  useEffect(() => {
    document.title = "Ready-Mix Concrete Volume Calculator | Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        "Calculate concrete volume in cubic meters, cubic feet, and cubic yards for slabs, columns, circular tubes, curbs, and stairs in Chennai."
      );
    }
  }, []);

  const applyPreset = (preset) => {
    setQuantity(preset.qty || 1);
    if (activeShape === 'slab') setSlab((p) => ({ ...p, ...preset.values }));
    else if (activeShape === 'column') setColumn((p) => ({ ...p, ...preset.values }));
    else if (activeShape === 'tube') setTube((p) => ({ ...p, ...preset.values }));
    else if (activeShape === 'curb') setCurb((p) => ({ ...p, ...preset.values }));
    else if (activeShape === 'stairs') setStairs((p) => ({ ...p, ...preset.values }));
  };

  const calculation = useMemo(() => {
    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const wastePct = Math.max(0, parseFloat(waste) || 0);
    let netCubicMeters = 0;
    let validationError = '';
    let dimensionSummary = '';

    if (activeShape === 'slab') {
      const l = toMeters(slab.length, slab.lengthUnit);
      const w = toMeters(slab.width, slab.widthUnit);
      const h = toMeters(slab.thickness, slab.thicknessUnit);
      netCubicMeters = l * w * h * qty;
      dimensionSummary = `${slab.length}${slab.lengthUnit} × ${slab.width}${slab.widthUnit} × ${slab.thickness}${slab.thicknessUnit} (Qty: ${qty})`;
    } else if (activeShape === 'column') {
      const d = toMeters(column.diameter, column.diameterUnit);
      const h = toMeters(column.height, column.heightUnit);
      const r = d / 2;
      netCubicMeters = Math.PI * r * r * h * qty;
      dimensionSummary = `Dia ${column.diameter}${column.diameterUnit} × Height ${column.height}${column.heightUnit} (Qty: ${qty})`;
    } else if (activeShape === 'tube') {
      const d1 = toMeters(tube.outerDia, tube.outerDiaUnit);
      const d2 = toMeters(tube.innerDia, tube.innerDiaUnit);
      const h = toMeters(tube.height, tube.heightUnit);
      if (d2 >= d1 && d1 > 0) {
        validationError = 'Inner diameter must be smaller than Outer diameter.';
        netCubicMeters = 0;
      } else {
        const r1 = d1 / 2;
        const r2 = d2 / 2;
        netCubicMeters = Math.PI * (r1 * r1 - r2 * r2) * h * qty;
      }
      dimensionSummary = `Outer ${tube.outerDia}${tube.outerDiaUnit}, Inner ${tube.innerDia}${tube.innerDiaUnit} × Height ${tube.height}${tube.heightUnit} (Qty: ${qty})`;
    } else if (activeShape === 'curb') {
      const cd = toMeters(curb.curbDepth, curb.curbDepthUnit);
      const gw = toMeters(curb.gutterWidth, curb.gutterWidthUnit);
      const ch = toMeters(curb.curbHeight, curb.curbHeightUnit);
      const ft = toMeters(curb.flagThickness, curb.flagThicknessUnit);
      const l = toMeters(curb.length, curb.lengthUnit);
      const crossSectionArea = cd * (ch + ft) + gw * ft;
      netCubicMeters = crossSectionArea * l * qty;
      dimensionSummary = `Curb ${curb.curbDepth}${curb.curbDepthUnit}×${curb.curbHeight}${curb.curbHeightUnit}, Gutter ${curb.gutterWidth}${curb.gutterWidthUnit}, Flag ${curb.flagThickness}${curb.flagThicknessUnit}, Len ${curb.length}${curb.lengthUnit} (Qty: ${qty})`;
    } else if (activeShape === 'stairs') {
      const runM = toMeters(stairs.run, stairs.runUnit);
      const riseM = toMeters(stairs.rise, stairs.riseUnit);
      const widthM = toMeters(stairs.width, stairs.widthUnit);
      const platformM = toMeters(stairs.platformDepth, stairs.platformDepthUnit);
      const n = Math.max(1, parseInt(stairs.steps, 10) || 1);

      const stepsSumVolume = runM * widthM * riseM * (((n - 1) * n) / 2);
      const platformVolume = platformM * widthM * (n * riseM);
      netCubicMeters = (stepsSumVolume + platformVolume) * qty;
      dimensionSummary = `${n} Steps (Run ${stairs.run}${stairs.runUnit}, Rise ${stairs.rise}${stairs.riseUnit}, Width ${stairs.width}${stairs.widthUnit}, Platform ${stairs.platformDepth}${stairs.platformDepthUnit}, Qty: ${qty})`;
    }

    const totalCubicMeters = netCubicMeters * (1 + wastePct / 100);
    const totalCubicFeet = totalCubicMeters * 35.3146667;
    const totalCubicYards = totalCubicMeters * 1.30795062;
    const estimatedTons = totalCubicMeters * 2.4;
    const estimatedKg = totalCubicMeters * 2400;
    const truckloads = totalCubicMeters > 0 ? Math.ceil(totalCubicMeters / 7) : 0;

    return {
      netCubicMeters: parseFloat(netCubicMeters.toFixed(2)),
      volume: parseFloat(totalCubicMeters.toFixed(2)),
      cubicFeet: parseFloat(totalCubicFeet.toFixed(2)),
      cubicYards: parseFloat(totalCubicYards.toFixed(2)),
      tons: parseFloat(estimatedTons.toFixed(2)),
      kg: Math.round(estimatedKg),
      truckloads,
      validationError,
      dimensionSummary,
      wastePct
    };
  }, [activeShape, slab, column, tube, curb, stairs, quantity, waste]);

  const currentConfig = SHAPE_CONFIGS[activeShape];

  const handleAddProjectItem = () => {
    if (calculation.volume <= 0 || calculation.validationError) return;
    setProjectItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        shapeTitle: currentConfig.tabLabel,
        grade: currentConfig.grade,
        volume: calculation.volume,
        cubicFeet: calculation.cubicFeet,
        summary: `${currentConfig.tabLabel}: ${calculation.dimensionSummary} (+${calculation.wastePct}% waste) = ${calculation.volume} Cu.m`
      }
    ]);
  };

  const handleRemoveProjectItem = (id) => {
    setProjectItems((prev) => prev.filter((item) => item.id !== id));
  };

  const projectTotalVolume = useMemo(() => {
    const sum = projectItems.reduce((acc, item) => acc + item.volume, 0);
    return parseFloat(sum.toFixed(2));
  }, [projectItems]);

  const handleSingleEnquiry = () => {
    openQuoteModal({
      volume: calculation.volume,
      grade: currentConfig.grade,
      notes: `Mix Calculator Estimate — ${currentConfig.tabLabel}: ${calculation.dimensionSummary} with ${calculation.wastePct}% waste margin = ${calculation.volume} Cu.m (${calculation.cubicFeet} Cu.ft / ${calculation.cubicYards} Cu.yd).`
    });
  };

  const handleCombinedEnquiry = () => {
    const breakdown = projectItems.map((item, idx) => `${idx + 1}. ${item.summary}`).join('\n');
    openQuoteModal({
      volume: projectTotalVolume,
      grade: projectItems[0]?.grade || currentConfig.grade,
      notes: `Combined Project Concrete Estimate (Total: ${projectTotalVolume} Cu.m):\n${breakdown}`
    });
  };

  return (
    <section id="calculator" style={{ background: 'var(--color-bg-main)', position: 'relative' }}>
      <div className="vector-glow vector-glow-orange" style={{ top: '10%', right: '15%' }} />

      <div className="container">
        <div className="section-title calc-page-heading reveal">
          <h2>Concrete <span>Mix Calculator</span></h2>
          <p>
            Calculate accurate ready-mix concrete volume in Cubic Meters, Cubic Feet, and Cubic Yards across slabs, columns, circular rings, curbs, and staircases.
          </p>
        </div>

        {/* 5 Shape Selector Segmented Bar */}
        <div className="calc-shape-tabs reveal" role="tablist" aria-label="Concrete structure shapes">
          {Object.values(SHAPE_CONFIGS).map((cfg) => (
            <button
              key={cfg.id}
              type="button"
              role="tab"
              aria-selected={activeShape === cfg.id}
              className={`calc-shape-tab ${activeShape === cfg.id ? 'active' : ''}`}
              onClick={() => setActiveShape(cfg.id)}
            >
              {cfg.tabLabel}
            </button>
          ))}
        </div>

        {/* Redesigned 2-Column Top-Aligned Engineering Cockpit */}
        <div className="calculator-box reveal">
          <div className="calc-grid">
            {/* LEFT COLUMN: Blueprint Info + Presets + Dynamic Inputs (Zero Dead Space) */}
            <div className="calc-left-panel">
              <div className="calc-blueprint-banner">
                <div className="calc-blueprint-copy">
                  <span className="calc-eyebrow-tag">IS 456 Geometry • {currentConfig.grade} Recommended</span>
                  <h3>{currentConfig.title}</h3>
                  <p>{currentConfig.desc}</p>
                  {currentConfig.presets && (
                    <div className="calc-presets-row">
                      <span className="calc-presets-label">Quick Presets:</span>
                      {currentConfig.presets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="calc-preset-chip"
                          onClick={() => applyPreset(preset)}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <ShapeDiagram shape={activeShape} />
              </div>

              <div className="calc-inputs-card">
                <div className="calc-inputs">
                  {activeShape === 'slab' && (
                    <>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Length (l)"
                          value={slab.length}
                          onValueChange={(v) => setSlab((p) => ({ ...p, length: v }))}
                          unit={slab.lengthUnit}
                          onUnitChange={(u) => setSlab((p) => ({ ...p, lengthUnit: u }))}
                        />
                        <DimensionField
                          label="Width (w)"
                          value={slab.width}
                          onValueChange={(v) => setSlab((p) => ({ ...p, width: v }))}
                          unit={slab.widthUnit}
                          onUnitChange={(u) => setSlab((p) => ({ ...p, widthUnit: u }))}
                        />
                      </div>
                      <DimensionField
                        label="Thickness or Height (h)"
                        value={slab.thickness}
                        onValueChange={(v) => setSlab((p) => ({ ...p, thickness: v }))}
                        unit={slab.thicknessUnit}
                        onUnitChange={(u) => setSlab((p) => ({ ...p, thicknessUnit: u }))}
                      />
                    </>
                  )}

                  {activeShape === 'column' && (
                    <div className="calc-two-col">
                      <DimensionField
                        label="Diameter (d)"
                        value={column.diameter}
                        onValueChange={(v) => setColumn((p) => ({ ...p, diameter: v }))}
                        unit={column.diameterUnit}
                        onUnitChange={(u) => setColumn((p) => ({ ...p, diameterUnit: u }))}
                      />
                      <DimensionField
                        label="Depth or Height (h)"
                        value={column.height}
                        onValueChange={(v) => setColumn((p) => ({ ...p, height: v }))}
                        unit={column.heightUnit}
                        onUnitChange={(u) => setColumn((p) => ({ ...p, heightUnit: u }))}
                      />
                    </div>
                  )}

                  {activeShape === 'tube' && (
                    <>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Outer Diameter (d₁)"
                          value={tube.outerDia}
                          onValueChange={(v) => setTube((p) => ({ ...p, outerDia: v }))}
                          unit={tube.outerDiaUnit}
                          onUnitChange={(u) => setTube((p) => ({ ...p, outerDiaUnit: u }))}
                        />
                        <DimensionField
                          label="Inner Diameter (d₂)"
                          value={tube.innerDia}
                          onValueChange={(v) => setTube((p) => ({ ...p, innerDia: v }))}
                          unit={tube.innerDiaUnit}
                          onUnitChange={(u) => setTube((p) => ({ ...p, innerDiaUnit: u }))}
                        />
                      </div>
                      <DimensionField
                        label="Length or Height (h)"
                        value={tube.height}
                        onValueChange={(v) => setTube((p) => ({ ...p, height: v }))}
                        unit={tube.heightUnit}
                        onUnitChange={(u) => setTube((p) => ({ ...p, heightUnit: u }))}
                      />
                    </>
                  )}

                  {activeShape === 'curb' && (
                    <>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Curb Depth"
                          value={curb.curbDepth}
                          onValueChange={(v) => setCurb((p) => ({ ...p, curbDepth: v }))}
                          unit={curb.curbDepthUnit}
                          onUnitChange={(u) => setCurb((p) => ({ ...p, curbDepthUnit: u }))}
                        />
                        <DimensionField
                          label="Gutter Width"
                          value={curb.gutterWidth}
                          onValueChange={(v) => setCurb((p) => ({ ...p, gutterWidth: v }))}
                          unit={curb.gutterWidthUnit}
                          onUnitChange={(u) => setCurb((p) => ({ ...p, gutterWidthUnit: u }))}
                        />
                      </div>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Curb Height"
                          value={curb.curbHeight}
                          onValueChange={(v) => setCurb((p) => ({ ...p, curbHeight: v }))}
                          unit={curb.curbHeightUnit}
                          onUnitChange={(u) => setCurb((p) => ({ ...p, curbHeightUnit: u }))}
                        />
                        <DimensionField
                          label="Flag Thickness"
                          value={curb.flagThickness}
                          onValueChange={(v) => setCurb((p) => ({ ...p, flagThickness: v }))}
                          unit={curb.flagThicknessUnit}
                          onUnitChange={(u) => setCurb((p) => ({ ...p, flagThicknessUnit: u }))}
                        />
                      </div>
                      <DimensionField
                        label="Length (l)"
                        value={curb.length}
                        onValueChange={(v) => setCurb((p) => ({ ...p, length: v }))}
                        unit={curb.lengthUnit}
                        onUnitChange={(u) => setCurb((p) => ({ ...p, lengthUnit: u }))}
                      />
                    </>
                  )}

                  {activeShape === 'stairs' && (
                    <>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Run (Tread Depth)"
                          value={stairs.run}
                          onValueChange={(v) => setStairs((p) => ({ ...p, run: v }))}
                          unit={stairs.runUnit}
                          onUnitChange={(u) => setStairs((p) => ({ ...p, runUnit: u }))}
                        />
                        <DimensionField
                          label="Rise (Step Height)"
                          value={stairs.rise}
                          onValueChange={(v) => setStairs((p) => ({ ...p, rise: v }))}
                          unit={stairs.riseUnit}
                          onUnitChange={(u) => setStairs((p) => ({ ...p, riseUnit: u }))}
                        />
                      </div>
                      <div className="calc-two-col">
                        <DimensionField
                          label="Stair Width"
                          value={stairs.width}
                          onValueChange={(v) => setStairs((p) => ({ ...p, width: v }))}
                          unit={stairs.widthUnit}
                          onUnitChange={(u) => setStairs((p) => ({ ...p, widthUnit: u }))}
                        />
                        <DimensionField
                          label="Platform / Landing Depth"
                          value={stairs.platformDepth}
                          onValueChange={(v) => setStairs((p) => ({ ...p, platformDepth: v }))}
                          unit={stairs.platformDepthUnit}
                          onUnitChange={(u) => setStairs((p) => ({ ...p, platformDepthUnit: u }))}
                        />
                      </div>
                      <div className="calc-input-group">
                        <label>Number of Steps (Risers)</label>
                        <div className="calc-input-row">
                          <input
                            type="number"
                            min="1"
                            max="200"
                            step="1"
                            value={stairs.steps}
                            onChange={(e) => setStairs((p) => ({ ...p, steps: e.target.value }))}
                          />
                          <span className="calc-unit">steps</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Common Quantity & Waste Margin */}
                  <div className="calc-two-col">
                    <div className="calc-input-group">
                      <label>Quantity (Identical Units)</label>
                      <div className="calc-input-row">
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                        />
                        <span className="calc-unit">nos</span>
                      </div>
                    </div>

                    <div className="calc-input-group">
                      <label>Waste / Spillage Margin</label>
                      <div className="calc-input-row">
                        <input
                          type="number"
                          min="0"
                          max="30"
                          step="1"
                          value={waste}
                          onChange={(e) => setWaste(e.target.value)}
                        />
                        <span className="calc-unit">%</span>
                      </div>
                    </div>
                  </div>

                  {calculation.validationError && (
                    <div className="form-alert error" style={{ marginBottom: 0 }}>
                      {calculation.validationError}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Flush Top-Aligned Sticky Output & Dispatch Card */}
            <div className="calc-result-box">
              <h4>Required Concrete Volume</h4>
              <div className="calc-result-value">{calculation.volume}</div>
              <div className="calc-result-desc">
                Cubic Meters (m³ / Cu.m) {calculation.wastePct > 0 ? `(incl. ${calculation.wastePct}% waste)` : '(Net)'}
              </div>

              <div className="calc-unit-badges">
                <div className="calc-unit-badge">
                  <span>{calculation.cubicFeet}</span>
                  <small>Cubic Feet (ft³)</small>
                </div>
                <div className="calc-unit-badge">
                  <span>{calculation.cubicYards}</span>
                  <small>Cubic Yards (yd³)</small>
                </div>
              </div>

              <div className="calc-breakdown-list">
                <div>
                  <span>Net Geometric Volume:</span>
                  <strong>{calculation.netCubicMeters} m³</strong>
                </div>
                <div>
                  <span>Est. Concrete Weight:</span>
                  <strong>{calculation.tons} Tons ({calculation.kg.toLocaleString()} kg)</strong>
                </div>
                <div>
                  <span>Est. Transit Mixer Loads:</span>
                  <strong style={{ color: 'var(--color-brand)' }}>~ {calculation.truckloads} Truck(s)</strong>
                </div>
                <div>
                  <span>Recommended IS Grade:</span>
                  <strong style={{ color: 'var(--color-brand)' }}>{currentConfig.rec}</strong>
                </div>
              </div>

              <div className="calc-result-actions">
                <button
                  type="button"
                  className="cta-button"
                  style={{ width: '100%' }}
                  disabled={calculation.volume <= 0 || Boolean(calculation.validationError)}
                  onClick={handleSingleEnquiry}
                >
                  Send Order Enquiry
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-on-olive"
                  style={{ width: '100%' }}
                  disabled={calculation.volume <= 0 || Boolean(calculation.validationError)}
                  onClick={handleAddProjectItem}
                >
                  + Add to Project Estimate List
                </button>
              </div>
            </div>
          </div>

          {/* Combined Multi-Structure Project Estimate List */}
          {projectItems.length > 0 && (
            <div className="calc-project-list">
              <div className="calc-project-list-header">
                <h4>Combined Project Estimate ({projectItems.length} Item{projectItems.length > 1 ? 's' : ''})</h4>
                <button
                  type="button"
                  className="calc-clear-btn"
                  onClick={() => setProjectItems([])}
                >
                  Clear All
                </button>
              </div>

              <div className="calc-project-rows">
                {projectItems.map((item) => (
                  <div key={item.id} className="calc-project-row">
                    <span>{item.summary}</span>
                    <button
                      type="button"
                      className="calc-remove-btn"
                      onClick={() => handleRemoveProjectItem(item.id)}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="calc-project-footer">
                <div>
                  <span>Total Project Volume: </span>
                  <strong>{projectTotalVolume} Cu.m</strong>
                  <small> (~{Math.ceil(projectTotalVolume / 7)} Transit Mixer Loads)</small>
                </div>
                <button
                  type="button"
                  className="cta-button"
                  onClick={handleCombinedEnquiry}
                >
                  Enquire Combined Total ({projectTotalVolume} Cu.m) →
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginTop: '4rem' }} className="reveal">
          <div style={{ width: '100%', height: '350px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', boxShadow: 'var(--shadow-md)' }}>
            <img src={designImg} alt="Micro Concrete Aimil Compression and Flexural Strength Testing Laboratory" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-brand)', fontSize: '1.5rem', marginBottom: '1rem' }}>Estimating Structural Mixes</h3>
            <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              Different structural members require specific concrete grades to withstand load and environmental demands. Standard slabs typically use M20 grade, while high-stress load-bearing columns, staircases, and deep pile foundations require M25 or M30 grades to guarantee safety margins.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ padding: '1rem', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                <span><strong>Slabs, Curbs &amp; Beams:</strong> 10cm – 15cm thickness (M20/M25)</span>
                <span style={{ color: 'var(--color-brand)', fontWeight: '600' }}>Standard</span>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                <span><strong>Columns, Piles &amp; Heavy Slabs:</strong> M25 / M30 / M35</span>
                <span style={{ color: 'var(--color-brand)', fontWeight: '600' }}>Premium RCC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
