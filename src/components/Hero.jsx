import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import plantHero from '../assets/concrete_plant_hero.png';
import fleetImg from '../assets/concrete_fleet.png';
import structureImg from '../assets/concrete_structure.png';

const slides = [
  {
    image: plantHero,
    title: <>Building Strength <br />Through <span>Precision</span></>,
    desc: "Micro ReadyMix Concrete delivers high-performance, quality-certified concrete solutions Chennai construction projects can rely on. Dual automated batching and GPS-tracked delivery."
  },
  {
    image: fleetImg,
    title: <>Continuous Supply <br />&amp; <span>Reliable Fleet</span></>,
    desc: "Operating an active fleet of 18 transit mixers and Schwing Stetter line pumps to ensure non-stop concrete deliveries across North, West, South, and East Chennai."
  },
  {
    image: structureImg,
    title: <>Certified Quality <br />For <span>Every Structure</span></>,
    desc: "Rigorous laboratory compression testing and strict adherence to IS standards. Delivering premium structural strength for slabs, beams, columns, and foundations."
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Image Slideshow with Overlay */}
      <div className="hero-slideshow-container">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide-bg ${idx === current ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
        <div className="hero-slideshow-overlay" />
      </div>

      {/* Background Vector Glows */}
      <div className="vector-glow vector-glow-orange" style={{ top: '5%', right: '10%', zIndex: 1 }} />
      <div className="vector-glow vector-glow-rust" style={{ bottom: '15%', left: '5%', zIndex: 1 }} />
      <div className="vector-grid-crosshair" style={{ top: '15%', left: '10%', zIndex: 1 }} />
      <div className="vector-grid-crosshair" style={{ bottom: '20%', right: '15%', zIndex: 1 }} />

      <div className="container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-content">
          <div key={current} className="hero-text-animate">
            <h1>
              {slides[current].title}
            </h1>
            <p>
              {slides[current].desc}
            </p>
          </div>
          <div className="hero-buttons">
            <Link to="/contact" className="cta-button" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
              Enquire Now
            </Link>
            <a 
              href="/Micro-ReadyMix-Concrete-Brochure.pdf" 
              download="Micro-ReadyMix-Concrete-Brochure.pdf" 
              className="btn-secondary"
            >
              Download Brochure
            </a>
          </div>
        </div>
        <div className="hero-visual reveal-right">
          <div className="hexagon-wrapper">
            <div className="hexagon-outline">
              <div className="hexagon-inner">
                <img 
                  src={plantHero} 
                  alt="Micro ReadyMix Concrete Batching Plant" 
                  className="hexagon-img" 
                />
              </div>
            </div>
            <div className="hexagon-badge">
              <div className="badge-number">1.5L+</div>
              <div className="badge-text">
                Cubic Meters<br />
                Supplied
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
