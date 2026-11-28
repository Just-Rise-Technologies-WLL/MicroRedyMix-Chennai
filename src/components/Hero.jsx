import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import plantHero from '../assets/concrete_plant_hero.png';
import fleetImg from '../assets/concrete_fleet.png';
import structureImg from '../assets/concrete_structure.png';

const TOTAL_FRAMES = 180;

const slides = [
  {
    image: plantHero,
    title: <>Certified Quality <br />For <span>Every Structure</span></>,
    desc: "Rigorous laboratory compression testing and strict adherence to IS standards. Delivering premium structural strength for slabs, beams, columns, and foundations."
  },
  {
    image: fleetImg,
    title: <>Continuous Supply <br />&amp; <span>Reliable Fleet</span></>,
    desc: "Operating an active fleet of 18 transit mixers and Schwing Stetter line pumps to ensure non-stop concrete deliveries across North, West, South, and East Chennai."
  },
  {
    image: structureImg,
    title: <>Building Strength <br />Through <span>Precision</span></>,
    desc: "Micro ReadyMix Concrete delivers high-performance, quality-certified concrete solutions Chennai construction projects can rely on. Dual automated batching and GPS-tracked delivery."
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contentOpacity, setContentOpacity] = useState(1);
  const [overlayOpacity, setOverlayOpacity] = useState(0.85);
  const [contentTransform, setContentTransform] = useState(0);
  
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);
  const animFrameId = useRef(null);

  // Preload frame images sequence
  useEffect(() => {
    const loadedImages = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i).padStart(3, '0');
      img.src = `/video-frames/frame_${numStr}.jpg`;
      if (i === 1) {
        img.onload = () => {
          const canvas = canvasRef.current;
          if (canvas) {
            canvas.width = canvas.clientWidth || window.innerWidth;
            canvas.height = canvas.clientHeight || window.innerHeight;
            const ctx = canvas.getContext('2d');
            drawCoverImage(ctx, img);
          }
        };
      }
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  // Cover aspect ratio image canvas renderer (Queries canvas element size directly)
  const drawCoverImage = (ctx, img) => {
    if (!img || !img.complete || !img.naturalWidth || !ctx || !ctx.canvas) return;
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    if (!width || !height) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      renderWidth = width;
      renderHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - renderHeight) / 2;
    } else {
      renderWidth = height * imgRatio;
      renderHeight = height;
      offsetX = (width - renderWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
  };

  // Window resize handler for canvas
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        const img = imagesRef.current[currentFrameRef.current];
        if (img) drawCoverImage(ctx, img);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Multi-Slide Scroll Timeline Loop
  useEffect(() => {
    let lastRenderedFrame = -1;

    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;

      if (totalScrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);

      // Exact Timeline Keyframe Logic:
      // 1. Slide 0 (Quality): progress 0.0 -> 0.07 (Visible on load, fades out 0.02 -> 0.07)
      // 2. Full Uninterrupted Video Scrubbing: progress 0.07 -> 0.62
      //    (Overlay = 0: Video 1 truck moving -> Zoom-in transition -> Video 2 camera pan across real plant)
      // 3. Slide 1 (Fleet): progress 0.62 -> 0.81 (Frame 180 held; dark background fades in immediately at 0.62 and stays dark)
      // 4. Slide 2 (Precision): progress 0.81 -> 1.0 (Frame 180 held under dark background; fades in 0.81->0.91, visible till 1.0)

      let activeSlide = 0;
      let opacity = 0;
      let targetFrame = 0;
      let bgOverlay = 0;

      if (progress <= 0.07) {
        activeSlide = 0;
        targetFrame = 0;
        if (progress <= 0.02) {
          opacity = 1;
        } else {
          opacity = 1 - (progress - 0.02) / 0.05;
        }
        bgOverlay = opacity * 0.85;
      } else if (progress > 0.07 && progress < 0.62) {
        activeSlide = 0;
        opacity = 0; // Pure unobstructed 2-video scrubbing!
        bgOverlay = 0;
        const videoRatio = Math.min((progress - 0.07) / 0.55, 1);
        targetFrame = Math.min(Math.floor(videoRatio * TOTAL_FRAMES), TOTAL_FRAMES - 1);
      } else if (progress >= 0.62 && progress <= 0.81) {
        activeSlide = 1;
        targetFrame = TOTAL_FRAMES - 1; // Hold on final plant frame 180
        if (progress < 0.69) {
          opacity = (progress - 0.62) / 0.07;
          bgOverlay = opacity * 0.92; // Smoothly darken immediately after video finishes
        } else if (progress <= 0.75) {
          opacity = 1;
          bgOverlay = 0.92;
        } else {
          opacity = 1 - (progress - 0.75) / 0.06;
          bgOverlay = 0.92; // Stay continuously dark between Slide 1 & Slide 2
        }
      } else {
        activeSlide = 2;
        targetFrame = TOTAL_FRAMES - 1; // Hold on final plant frame 180
        bgOverlay = 0.92; // Stay continuously dark till next section
        if (progress < 0.91) {
          opacity = (progress - 0.81) / 0.10;
        } else {
          opacity = 1;
        }
      }

      currentFrameRef.current = targetFrame;
      setCurrentSlide(activeSlide);
      setContentOpacity(Math.min(Math.max(opacity, 0), 1));
      setOverlayOpacity(Math.min(Math.max(bgOverlay, 0), 0.95));
      setContentTransform((1 - opacity) * 20);
    };

    const renderLoop = () => {
      const targetFrame = currentFrameRef.current;
      if (targetFrame !== lastRenderedFrame) {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          const img = imagesRef.current[targetFrame];
          if (img) {
            drawCoverImage(ctx, img);
            lastRenderedFrame = targetFrame;
          }
        }
      }
      animFrameId.current = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    animFrameId.current = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="hero-scroll-wrapper" style={{ position: 'relative', height: '420vh' }}>
      <section id="home" className="hero-section hero-sticky-container" style={{ position: 'sticky', top: 0, width: '100%', overflow: 'hidden', zIndex: 1 }}>
        {/* Canvas Scrollytelling Layer */}
        <div className="hero-video-container">
          <canvas ref={canvasRef} className="hero-background-canvas" />
          {/* Dynamic Dark Gradient Overlay - Fades out completely during video scrubbing */}
          <div 
            className="hero-slideshow-overlay" 
            style={{ 
              opacity: overlayOpacity, 
              transition: 'opacity 0.15s linear' 
            }} 
          />
        </div>

        {/* Ambient Vector Glows */}
        <div className="vector-glow vector-glow-orange" style={{ top: '5%', right: '10%', zIndex: 1, opacity: contentOpacity }} />
        <div className="vector-glow vector-glow-rust" style={{ bottom: '15%', left: '5%', zIndex: 1, opacity: contentOpacity }} />
        <div className="vector-grid-crosshair" style={{ top: '15%', left: '10%', zIndex: 1, opacity: contentOpacity }} />
        <div className="vector-grid-crosshair" style={{ bottom: '20%', right: '15%', zIndex: 1, opacity: contentOpacity }} />

        {/* Hero Content Grid (Fits 100% in viewport across screen sizes) */}
        <div 
          className="container hero-grid" 
          style={{ 
            position: 'relative', 
            zIndex: 2, 
            opacity: contentOpacity,
            transform: `translateY(${contentTransform}px)`,
            transition: 'opacity 0.12s linear, transform 0.12s linear',
            pointerEvents: contentOpacity > 0.3 ? 'auto' : 'none'
          }}
        >
          <div className="hero-content">
            <div key={currentSlide} className="hero-text-animate">
              <h1>
                {slides[currentSlide].title}
              </h1>
              <p>
                {slides[currentSlide].desc}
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
          <div className="hero-visual">
            <div className="hexagon-wrapper">
              <div className="hexagon-outline">
                <div className="hexagon-inner">
                  <img 
                    src={slides[currentSlide].image} 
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

        {/* Interactive Scroll Prompt Indicator */}
        <div 
          className="hero-scroll-prompt"
          style={{
            position: 'absolute',
            bottom: '25px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            textAlign: 'center',
            color: 'var(--color-brand)',
            opacity: contentOpacity < 0.2 ? 0.9 : 0.4 * contentOpacity,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none'
          }}
        >
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600, marginBottom: '4px', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
            Scroll to Explore Story
          </div>
          <div className="scroll-arrow-anim" style={{ fontSize: '1.1rem' }}>↓</div>
        </div>
      </section>
    </div>
  );
}



