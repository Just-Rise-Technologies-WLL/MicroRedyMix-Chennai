import React, { useState, useEffect, useMemo } from 'react';
import designImg from '../assets/real_testing_lab.webp';
import { useQuoteModal } from '../context/QuoteModalContext';
import { trackCalculatorEstimate } from '../utils/analytics';

// Exact IEEE-754 international conversion factors to meters
const UNIT_TO_METERS = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144
};

const CUBIC_FEET_PER_M3 = 1 / Math.pow(0.3048, 3); // 35.31466672148859
const CUBIC_YARDS_PER_M3 = 1 / Math.pow(0.9144, 3); // 1.3079506193143922

const UNIT_OPTIONS = [
  { value: 'm', label: 'meters (m)' },
  { value: 'cm', label: 'cm' },
  { value: 'mm', label: 'mm' },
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
      { label: '5" Roof Slab (30×20 ft)', values: { length: 30, lengthUnit: 'ft', width: 20, widthUnit: 'ft', thickness: 5, thicknessUnit: 'in', qty: 1 } },
      { label: '6" Industrial Floor (10×8 m)', values: { length: 10, lengthUnit: 'm', width: 8, widthUnit: 'm', thickness: 150, thicknessUnit: 'mm', qty: 1 } },
      { label: 'Square Footing (5×5×1.5 ft × 8)', values: { length: 5, lengthUnit: 'ft', width: 5, widthUnit: 'ft', thickness: 1.5, thicknessUnit: 'ft', qty: 8 } }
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
      { label: '12" Pillar × 6 nos', values: { diameter: 12, diameterUnit: 'in', height: 10, heightUnit: 'ft', qty: 6 } },
      { label: '450mm Pile (10m deep)', values: { diameter: 450, diameterUnit: 'mm', height: 10, heightUnit: 'm', qty: 4 } },
      { label: '600mm Bridge Pier', values: { diameter: 600, diameterUnit: 'mm', height: 6, heightUnit: 'm', qty: 2 } }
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
      { label: 'Well Ring (2.5m OD / 2.0m ID)', values: { outerDia: 2.5, outerDiaUnit: 'm', innerDia: 2.0, innerDiaUnit: 'm', height: 3, heightUnit: 'm', qty: 1 } },
      { label: 'Solid Circular Pad (4m Dia)', values: { outerDia: 4, outerDiaUnit: 'm', innerDia: 0, innerDiaUnit: 'm', height: 200, heightUnit: 'mm', qty: 1 } }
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
      { label: 'Standard Road Kerb (50m)', values: { curbDepth: 150, curbDepthUnit: 'mm', gutterWidth: 300, gutterWidthUnit: 'mm', curbHeight: 150, curbHeightUnit: 'mm', flagThickness: 150, flagThicknessUnit: 'mm', length: 50, lengthUnit: 'm', qty: 1 } },
      { label: 'Driveway Edging (100 ft)', values: { curbDepth: 6, curbDepthUnit: 'in', gutterWidth: 12, gutterWidthUnit: 'in', curbHeight: 6, curbHeightUnit: 'in', flagThickness: 5, flagThicknessUnit: 'in', length: 100, lengthUnit: 'ft', qty: 1 } }
    ]
  },
  stairs: {
    id: 'stairs',
    tabLabel: 'Stairs',
    title: 'RCC Staircase & Landing',
    grade: 'M25',
    rec: 'M25 (RCC Staircase) / M20',
    desc: 'IS 456 inclined waist-slab staircase with triangular steps & landing, or solid ground-supported steps.',
    presets: [
      { label: '10-Step Residential (4 ft wide)', values: { stairType: 'waist', run: 10, runUnit: 'in', rise: 6, riseUnit: 'in', width: 4, widthUnit: 'ft', waistThickness: 6, waistThicknessUnit: 'in', platformDepth: 4, platformDepthUnit: 'ft', steps: 10, qty: 1 } },
      { label: '18-Step Commercial (1.5m wide)', values: { stairType: 'waist', run: 300, runUnit: 'mm', rise: 150, riseUnit: 'mm', width: 1.5, widthUnit: 'm', waistThickness: 150, waistThicknessUnit: 'mm', platformDepth: 1.5, platformDepthUnit: 'm', steps: 18, qty: 1 } }
    ]
  }
};

function toMeters(value, unit) {
  const num = parseFloat(value);
  if (Number.isNaN(num) || num < 0) return 0;
  return num * (UNIT_TO_METERS[unit] ?? 1);
}

// Adaptive precision so small cm / mm / inch calculations never round down to 0 or drift across units
function formatVol(val) {
  if (!Number.isFinite(val) || val <= 0) return 0;
  if (val < 0.01) return parseFloat(val.toFixed(4));
  if (val < 1) return parseFloat(val.toFixed(3));
  return parseFloat(val.toFixed(2));
}

function formatMeterHint(value, unit) {
  const num = parseFloat(value);
  if (Number.isNaN(num) || num <= 0 || unit === 'm') return null;
  const m = num * (UNIT_TO_METERS[unit] ?? 1);
  return `= ${parseFloat(m.toFixed(4))} m`;
}

function ShapeDiagram({ shape, stairType = 'waist' }) {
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

  if (stairType === 'waist') {
    return (
      <svg viewBox="0 0 260 124" className="calc-diagram-svg" aria-hidden="true">
        <polygon
          points="38,96 38,80 72,80 72,62 106,62 106,44 140,44 140,26 218,26 218,40 146,40 52,96"
          fill="rgba(255,167,38,0.18)"
          stroke={strokeBrand}
          strokeWidth="1.8"
        />
        <text x="42" y="74" fill={textFill} fontSize="9.5" fontWeight="600">Run</text>
        <text x="14" y="90" fill={textFill} fontSize="9.5" fontWeight="600">Rise</text>
        <text x="150" y="19" fill={textFill} fontSize="9.5" fontWeight="600">Landing</text>
        <text x="108" y="82" fill={textFill} fontSize="9.5" fontWeight="600">Waist Slab (t)</text>
        <text x="86" y="114" fill={textFill} fontSize="10" fontWeight="600">Width (w) × Steps</text>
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
  const meterHint = formatMeterHint(value, unit);
  return (
    <div className="calc-input-group">
      <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.4rem' }}>
        <span>{label}</span>
        {meterHint && (
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-brand)', textTransform: 'none', letterSpacing: 0 }}>
            {meterHint}
          </span>
        )}
      </label>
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
  const [projectItems, setProjectItems] = useState([]);

  // Each shape owns its own `qty` so presets/edits on one tab never leak onto another tab
  // 1. Slab / Square Footing / Wall
  const [slab, setSlab] = useState({
    length: 10, lengthUnit: 'm',
    width: 5, widthUnit: 'm',
    thickness: 15, thicknessUnit: 'cm',
    qty: 1
  });

  // 2. Hole / Column / Round Footings
  const [column, setColumn] = useState({
    diameter: 45, diameterUnit: 'cm',
    height: 3, heightUnit: 'm',
    qty: 1
  });

  // 3. Circular Slab or Tube
  const [tube, setTube] = useState({
    outerDia: 2.5, outerDiaUnit: 'm',
    innerDia: 1.5, innerDiaUnit: 'm',
    height: 2, heightUnit: 'm',
    qty: 1
  });

  // 4. Curb & Gutter Barrier
  const [curb, setCurb] = useState({
    curbDepth: 15, curbDepthUnit: 'cm',
    gutterWidth: 30, gutterWidthUnit: 'cm',
    curbHeight: 15, curbHeightUnit: 'cm',
    flagThickness: 15, flagThicknessUnit: 'cm',
    length: 20, lengthUnit: 'm',
    qty: 1
  });

  // 5. Stairs (Defaults to IS 456 RCC Waist-Slab Staircase; also supports Solid Ground Steps)
  const [stairs, setStairs] = useState({
    stairType: 'waist', // 'waist' | 'solid'
    run: 30, runUnit: 'cm',
    rise: 15, riseUnit: 'cm',
    width: 1.2, widthUnit: 'm',
    waistThickness: 15, waistThicknessUnit: 'cm',
    platformDepth: 1.2, platformDepthUnit: 'm',
    steps: 10,
    qty: 1
  });

  useEffect(() => {
    document.title = "Ready-Mix Concrete Volume Calculator | Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        "Calculate concrete volume in cubic meters, cubic feet, and cubic yards across m, cm, mm, ft, in, and yd for slabs, columns, circular tubes, curbs, and staircases."
      );
    }
  }, []);

  const currentQty =
    activeShape === 'slab' ? slab.qty :
    activeShape === 'column' ? column.qty :
    activeShape === 'tube' ? tube.qty :
    activeShape === 'curb' ? curb.qty :
    stairs.qty;

  const setCurrentQty = (val) => {
    if (activeShape === 'slab') setSlab((p) => ({ ...p, qty: val }));
    else if (activeShape === 'column') setColumn((p) => ({ ...p, qty: val }));
    else if (activeShape === 'tube') setTube((p) => ({ ...p, qty: val }));
    else if (activeShape === 'curb') setCurb((p) => ({ ...p, qty: val }));
    else if (activeShape === 'stairs') setStairs((p) => ({ ...p, qty: val }));
  };

  const applyPreset = (preset) => {
    const nextValues = { qty: 1, ...preset.values };
    if (activeShape === 'slab') setSlab((p) => ({ ...p, ...nextValues }));
    else if (activeShape === 'column') setColumn((p) => ({ ...p, ...nextValues }));
    else if (activeShape === 'tube') setTube((p) => ({ ...p, ...nextValues }));
    else if (activeShape === 'curb') setCurb((p) => ({ ...p, ...nextValues }));
    else if (activeShape === 'stairs') setStairs((p) => ({ ...p, ...nextValues }));
  };

  const calculation = useMemo(() => {
    const parsedQty = parseFloat(currentQty);
    const qty = Number.isNaN(parsedQty) || parsedQty < 0 ? 0 : parsedQty;
    const parsedWaste = parseFloat(waste);
    const wastePct = Number.isNaN(parsedWaste) || parsedWaste < 0 ? 0 : parsedWaste;

    let netCubicMeters = 0;
    let validationError = '';
    let dimensionSummary = '';
    let formulaCheck = '';

    if (activeShape === 'slab') {
      const l = toMeters(slab.length, slab.lengthUnit);
      const w = toMeters(slab.width, slab.widthUnit);
      const h = toMeters(slab.thickness, slab.thicknessUnit);
      netCubicMeters = l * w * h * qty;
      dimensionSummary = `${slab.length || 0}${slab.lengthUnit} × ${slab.width || 0}${slab.widthUnit} × ${slab.thickness || 0}${slab.thicknessUnit} (Qty: ${qty})`;
      formulaCheck = `${formatVol(l)}m × ${formatVol(w)}m × ${formatVol(h)}m × ${qty} nos`;
    } else if (activeShape === 'column') {
      const d = toMeters(column.diameter, column.diameterUnit);
      const h = toMeters(column.height, column.heightUnit);
      const r = d / 2;
      netCubicMeters = Math.PI * r * r * h * qty;
      dimensionSummary = `Dia ${column.diameter || 0}${column.diameterUnit} × Height ${column.height || 0}${column.heightUnit} (Qty: ${qty})`;
      formulaCheck = `π × (${formatVol(r)}m)² × ${formatVol(h)}m × ${qty} nos`;
    } else if (activeShape === 'tube') {
      const d1 = toMeters(tube.outerDia, tube.outerDiaUnit);
      const d2 = toMeters(tube.innerDia, tube.innerDiaUnit);
      const h = toMeters(tube.height, tube.heightUnit);
      if (d2 >= d1 && d1 > 0) {
        validationError = 'Inner diameter must be smaller than Outer diameter (set Inner Diameter to 0 for a solid circular slab).';
        netCubicMeters = 0;
      } else {
        const r1 = d1 / 2;
        const r2 = d2 / 2;
        netCubicMeters = Math.PI * (r1 * r1 - r2 * r2) * h * qty;
        formulaCheck = `π × ((${formatVol(r1)}m)² − (${formatVol(r2)}m)²) × ${formatVol(h)}m × ${qty} nos`;
      }
      dimensionSummary = `Outer ${tube.outerDia || 0}${tube.outerDiaUnit}, Inner ${tube.innerDia || 0}${tube.innerDiaUnit} × Height ${tube.height || 0}${tube.heightUnit} (Qty: ${qty})`;
    } else if (activeShape === 'curb') {
      const cd = toMeters(curb.curbDepth, curb.curbDepthUnit);
      const gw = toMeters(curb.gutterWidth, curb.gutterWidthUnit);
      const ch = toMeters(curb.curbHeight, curb.curbHeightUnit);
      const ft = toMeters(curb.flagThickness, curb.flagThicknessUnit);
      const l = toMeters(curb.length, curb.lengthUnit);
      const crossSectionArea = cd * (ch + ft) + gw * ft;
      netCubicMeters = crossSectionArea * l * qty;
      dimensionSummary = `Curb ${curb.curbDepth || 0}${curb.curbDepthUnit}×${curb.curbHeight || 0}${curb.curbHeightUnit}, Gutter ${curb.gutterWidth || 0}${curb.gutterWidthUnit}, Flag ${curb.flagThickness || 0}${curb.flagThicknessUnit}, Len ${curb.length || 0}${curb.lengthUnit} (Qty: ${qty})`;
      formulaCheck = `Area ${formatVol(crossSectionArea)}m² × Length ${formatVol(l)}m × ${qty} nos`;
    } else if (activeShape === 'stairs') {
      const runM = toMeters(stairs.run, stairs.runUnit);
      const riseM = toMeters(stairs.rise, stairs.riseUnit);
      const widthM = toMeters(stairs.width, stairs.widthUnit);
      const waistM = toMeters(stairs.waistThickness, stairs.waistThicknessUnit);
      const platformM = toMeters(stairs.platformDepth, stairs.platformDepthUnit);
      const parsedSteps = parseInt(stairs.steps, 10);
      const n = Number.isNaN(parsedSteps) || parsedSteps < 0 ? 0 : parsedSteps;

      if (stairs.stairType === 'waist') {
        // IS 456 RCC Waist-Slab Staircase: Inclined Waist Slab + n Triangular Steps + Top Landing Slab
        const pitchPerStep = Math.hypot(runM, riseM);
        const waistSlabVol = n * pitchPerStep * widthM * waistM;
        const stepsTriangleVol = n * (0.5 * runM * riseM) * widthM;
        const landingSlabVol = platformM * widthM * waistM;
        netCubicMeters = (waistSlabVol + stepsTriangleVol + landingSlabVol) * qty;
        dimensionSummary = `RCC Stair (${n} Steps: Run ${stairs.run || 0}${stairs.runUnit}, Rise ${stairs.rise || 0}${stairs.riseUnit}, Width ${stairs.width || 0}${stairs.widthUnit}, Waist ${stairs.waistThickness || 0}${stairs.waistThicknessUnit}, Landing ${stairs.platformDepth || 0}${stairs.platformDepthUnit}, Qty: ${qty})`;
        formulaCheck = `(Waist ${formatVol(waistSlabVol)}m³ + Steps ${formatVol(stepsTriangleVol)}m³ + Landing ${formatVol(landingSlabVol)}m³) × ${qty} nos`;
      } else {
        // Solid Ground-Supported Steps (if platformDepth === 0, all n steps use runM; if platformDepth > 0, top step is the platform)
        const stepsSumVolume =
          platformM > 0
            ? runM * widthM * riseM * (((n - 1) * n) / 2)
            : runM * widthM * riseM * ((n * (n + 1)) / 2);
        const platformVolume = platformM > 0 ? platformM * widthM * (n * riseM) : 0;
        netCubicMeters = (stepsSumVolume + platformVolume) * qty;
        dimensionSummary = `Solid Steps (${n} Steps: Run ${stairs.run || 0}${stairs.runUnit}, Rise ${stairs.rise || 0}${stairs.riseUnit}, Width ${stairs.width || 0}${stairs.widthUnit}, Platform ${stairs.platformDepth || 0}${stairs.platformDepthUnit}, Qty: ${qty})`;
        formulaCheck = `(Solid Steps ${formatVol(stepsSumVolume)}m³ + Platform ${formatVol(platformVolume)}m³) × ${qty} nos`;
      }
    }

    const totalCubicMeters = netCubicMeters * (1 + wastePct / 100);
    const netCubicFeet = netCubicMeters * CUBIC_FEET_PER_M3;
    const totalCubicFeet = totalCubicMeters * CUBIC_FEET_PER_M3;
    const totalCubicYards = totalCubicMeters * CUBIC_YARDS_PER_M3;
    const estimatedTons = totalCubicMeters * 2.4;
    const estimatedKg = totalCubicMeters * 2400;
    const truckloads = totalCubicMeters > 0 ? Math.ceil(totalCubicMeters / 7) : 0;

    return {
      rawNetCubicMeters: netCubicMeters,
      rawTotalCubicMeters: totalCubicMeters,
      rawTotalCubicFeet: totalCubicFeet,
      netCubicMeters: formatVol(netCubicMeters),
      netCubicFeet: formatVol(netCubicFeet),
      volume: formatVol(totalCubicMeters),
      cubicFeet: formatVol(totalCubicFeet),
      cubicYards: formatVol(totalCubicYards),
      tons: formatVol(estimatedTons),
      kg: Math.round(estimatedKg),
      truckloads,
      validationError,
      dimensionSummary,
      formulaCheck,
      wastePct: parseFloat(wastePct.toFixed(2))
    };
  }, [activeShape, slab, column, tube, curb, stairs, currentQty, waste]);

  const currentConfig = SHAPE_CONFIGS[activeShape];

  const handleAddProjectItem = () => {
    if (calculation.rawTotalCubicMeters <= 0 || calculation.validationError) return;
    setProjectItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        shapeTitle: currentConfig.tabLabel,
        grade: currentConfig.grade,
        rawVolume: calculation.rawTotalCubicMeters,
        rawCubicFeet: calculation.rawTotalCubicFeet,
        volume: calculation.volume,
        cubicFeet: calculation.cubicFeet,
        summary: `${currentConfig.tabLabel}: ${calculation.dimensionSummary} (+${calculation.wastePct}% waste) = ${calculation.volume} Cu.m (${calculation.cubicFeet} ft³)`
      }
    ]);
  };

  const handleRemoveProjectItem = (id) => {
    setProjectItems((prev) => prev.filter((item) => item.id !== id));
  };

  const projectTotals = useMemo(() => {
    const rawM3 = projectItems.reduce((acc, item) => acc + (item.rawVolume ?? item.volume), 0);
    const rawFt3 = rawM3 * CUBIC_FEET_PER_M3;
    return {
      m3: formatVol(rawM3),
      ft3: formatVol(rawFt3),
      trucks: rawM3 > 0 ? Math.ceil(rawM3 / 7) : 0
    };
  }, [projectItems]);

  const handleSingleEnquiry = () => {
    trackCalculatorEstimate({
      shape: activeShape,
      grade: currentConfig.grade,
      volume: calculation.volume
    });
    openQuoteModal({
      volume: calculation.volume,
      grade: currentConfig.grade,
      notes: `Mix Calculator Estimate — ${currentConfig.tabLabel}: ${calculation.dimensionSummary} with ${calculation.wastePct}% waste margin = ${calculation.volume} Cu.m (${calculation.cubicFeet} Cu.ft / ${calculation.cubicYards} Cu.yd).`
    });
  };

  const handleCombinedEnquiry = () => {
    trackCalculatorEstimate({
      shape: 'combined_project',
      grade: projectItems[0]?.grade || currentConfig.grade,
      volume: projectTotals.m3
    });
    const breakdown = projectItems.map((item, idx) => `${idx + 1}. ${item.summary}`).join('\n');
    openQuoteModal({
      volume: projectTotals.m3,
      grade: projectItems[0]?.grade || currentConfig.grade,
      notes: `Combined Project Concrete Estimate (Total: ${projectTotals.m3} Cu.m / ${projectTotals.ft3} Cu.ft):\n${breakdown}`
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
            {/* LEFT COLUMN: Blueprint Info + Presets + Dynamic Inputs */}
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
                <ShapeDiagram shape={activeShape} stairType={stairs.stairType} />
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
                          label="Curb Height (Above Gutter)"
                          value={curb.curbHeight}
                          onValueChange={(v) => setCurb((p) => ({ ...p, curbHeight: v }))}
                          unit={curb.curbHeightUnit}
                          onUnitChange={(u) => setCurb((p) => ({ ...p, curbHeightUnit: u }))}
                        />
                        <DimensionField
                          label="Flag / Gutter Thickness"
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
                      <div className="calc-input-group">
                        <label>Staircase Construction Type</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                          <button
                            type="button"
                            className={`calc-preset-chip ${stairs.stairType === 'waist' ? 'active' : ''}`}
                            style={{
                              padding: '0.55rem 0.75rem',
                              textAlign: 'center',
                              fontWeight: 600,
                              background: stairs.stairType === 'waist' ? 'var(--color-brand)' : 'var(--color-bg-alt)',
                              color: stairs.stairType === 'waist' ? '#FFFFFF' : 'var(--color-text-main)',
                              borderColor: stairs.stairType === 'waist' ? 'var(--color-brand)' : 'var(--color-border)'
                            }}
                            onClick={() => setStairs((p) => ({ ...p, stairType: 'waist' }))}
                          >
                            RCC Waist-Slab Staircase
                          </button>
                          <button
                            type="button"
                            className={`calc-preset-chip ${stairs.stairType === 'solid' ? 'active' : ''}`}
                            style={{
                              padding: '0.55rem 0.75rem',
                              textAlign: 'center',
                              fontWeight: 600,
                              background: stairs.stairType === 'solid' ? 'var(--color-brand)' : 'var(--color-bg-alt)',
                              color: stairs.stairType === 'solid' ? '#FFFFFF' : 'var(--color-text-main)',
                              borderColor: stairs.stairType === 'solid' ? 'var(--color-brand)' : 'var(--color-border)'
                            }}
                            onClick={() => setStairs((p) => ({ ...p, stairType: 'solid' }))}
                          >
                            Solid Ground-Supported Steps
                          </button>
                        </div>
                      </div>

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

                      <div className={stairs.stairType === 'waist' ? 'calc-two-col' : ''}>
                        {stairs.stairType === 'waist' && (
                          <DimensionField
                            label="Waist & Landing Slab Thickness"
                            value={stairs.waistThickness}
                            onValueChange={(v) => setStairs((p) => ({ ...p, waistThickness: v }))}
                            unit={stairs.waistThicknessUnit}
                            onUnitChange={(u) => setStairs((p) => ({ ...p, waistThicknessUnit: u }))}
                          />
                        )}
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
                      </div>
                    </>
                  )}

                  {/* Per-Tab Quantity & Waste Margin */}
                  <div className="calc-two-col">
                    <div className="calc-input-group">
                      <label>Quantity (Identical Units)</label>
                      <div className="calc-input-row">
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={currentQty}
                          onChange={(e) => setCurrentQty(e.target.value)}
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
                          step="0.5"
                          value={waste}
                          onChange={(e) => setWaste(e.target.value)}
                        />
                        <span className="calc-unit">%</span>
                      </div>
                    </div>
                  </div>

                  {/* Live Metric Verification Strip */}
                  {!calculation.validationError && calculation.formulaCheck && (
                    <div
                      style={{
                        padding: '0.65rem 0.9rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--color-bg-alt)',
                        border: '1px dashed var(--color-border)',
                        fontSize: '0.8rem',
                        color: 'var(--color-text-sub)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.35rem'
                      }}
                    >
                      <span><strong>Metric Check:</strong> {calculation.formulaCheck}</span>
                      <strong style={{ color: 'var(--color-olive-deep)' }}>
                        = {calculation.netCubicMeters} m³ ({calculation.netCubicFeet} ft³) Net
                      </strong>
                    </div>
                  )}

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
                  <small>Cubic Feet (ft³){calculation.wastePct > 0 ? ` (+${calculation.wastePct}%)` : ''}</small>
                </div>
                <div className="calc-unit-badge">
                  <span>{calculation.cubicYards}</span>
                  <small>Cubic Yards (yd³){calculation.wastePct > 0 ? ` (+${calculation.wastePct}%)` : ''}</small>
                </div>
              </div>

              <div className="calc-breakdown-list">
                <div>
                  <span>Net Volume (0% waste):</span>
                  <strong>{calculation.netCubicMeters} m³ ({calculation.netCubicFeet} ft³)</strong>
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
                  disabled={calculation.rawTotalCubicMeters <= 0 || Boolean(calculation.validationError)}
                  onClick={handleSingleEnquiry}
                >
                  Send Order Enquiry
                </button>
                <button
                  type="button"
                  className="btn-secondary btn-on-olive"
                  style={{ width: '100%' }}
                  disabled={calculation.rawTotalCubicMeters <= 0 || Boolean(calculation.validationError)}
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
                  <strong>{projectTotals.m3} Cu.m ({projectTotals.ft3} ft³)</strong>
                  <small> (~{projectTotals.trucks} Transit Mixer Loads)</small>
                </div>
                <button
                  type="button"
                  className="cta-button"
                  onClick={handleCombinedEnquiry}
                >
                  Enquire Combined Total ({projectTotals.m3} Cu.m) →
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
                <span><strong>Slabs, Curbs &amp; Beams:</strong> 100mm – 150mm thickness (M20/M25)</span>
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
