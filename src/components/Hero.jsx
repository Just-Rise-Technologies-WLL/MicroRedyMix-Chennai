import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import plantHero from '../assets/real_batching_plant.webp';
import fleetImg from '../assets/real_site_mixers.webp';
import structureImg from '../assets/real_testing_lab.webp';

const TOTAL_FRAMES = 180;
const LOW_BATCH_SIZE = 6;   // Browser HTTP/2 standard connection batch
const HD_BATCH_SIZE = 4;    // Gentle background HD upgrade stream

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

  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const contentGridRef = useRef(null);
  const glowOrangeRef = useRef(null);
  const glowRustRef = useRef(null);
  const crossTopRef = useRef(null);
  const crossBottomRef = useRef(null);
  const scrollPromptRef = useRef(null);

  // Dual-tier image caches (Low-Res 480x270 WebP proxies + HD 1280x720 WebP)
  const lowFramesRef = useRef(new Array(TOTAL_FRAMES));
  const hdFramesRef = useRef(new Array(TOTAL_FRAMES));

  // LERP & timeline refs (zero React re-renders during scroll ticks)
  const targetFrameFloatRef = useRef(0);
  const currentFrameFloatRef = useRef(0);
  const targetContentOpacityRef = useRef(1);
  const currentContentOpacityRef = useRef(1);
  const targetBgOverlayRef = useRef(0.85);
  const currentBgOverlayRef = useRef(0.85);
  const activeSlideRef = useRef(0);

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

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
  };

  useEffect(() => {
    let isCancelled = false;
    let animFrameId = null;
    let lowBatchTimer = null;
    let hdBatchTimer = null;
    let safetyTimer = null;
    let isReadyDispatched = false;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    const syncCanvasSize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }
    };

    syncCanvasSize();

    const emitProgress = (pct) => {
      window.__heroLoadProgress = pct;
      window.dispatchEvent(new CustomEvent('hero-load-progress', { detail: pct }));
    };

    const emitReady = () => {
      if (isReadyDispatched) return;
      isReadyDispatched = true;
      window.__heroLoadReady = true;
      emitProgress(100);
      window.dispatchEvent(new CustomEvent('hero-load-ready'));
    };

    // --- STEP 3: Gentle Background Tier-2 HD WebP Stream (Batches of 4) ---
    const startHdStream = () => {
      let hdIdx = 0;
      const loadNextHdBatch = () => {
        if (isCancelled || hdIdx >= TOTAL_FRAMES) return;
        const end = Math.min(hdIdx + HD_BATCH_SIZE, TOTAL_FRAMES);
        for (let k = hdIdx; k < end; k++) {
          const idx = k;
          const numStr = String(idx + 1).padStart(3, '0');
          const img = new Image();
          img.decoding = 'async';
          const onHdLoaded = () => {
            if (!isCancelled) {
              hdFramesRef.current[idx] = img;
            }
          };
          img.onload = onHdLoaded;
          img.src = `/video-frames/frame_${numStr}.webp?v=2`;
          if (img.complete && img.naturalWidth !== 0) {
            onHdLoaded();
          }
        }
        hdIdx = end;
        if (hdIdx < TOTAL_FRAMES) {
          hdBatchTimer = setTimeout(loadNextHdBatch, 30);
        }
      };
      hdBatchTimer = setTimeout(loadNextHdBatch, 80);
    };

    // --- STEP 2: Controlled Tier-1 Low-Res Proxy Batch Stream (Max 6 concurrent) ---
    let lowLoadedCount = 1;
    const onLowFrameSettled = () => {
      if (isCancelled) return;
      lowLoadedCount += 1;
      const pct = Math.min(100, Math.round((lowLoadedCount / TOTAL_FRAMES) * 100));
      emitProgress(pct);
      if (lowLoadedCount >= TOTAL_FRAMES) {
        emitReady();
        startHdStream();
      }
    };

    // 2.4s safety unlock so slow networks never hold PageLoader hostage
    safetyTimer = setTimeout(() => {
      if (!isCancelled && !isReadyDispatched) {
        emitReady();
        startHdStream();
      }
    }, 2400);

    const startLowBatchStream = () => {
      let nextFrameNum = 2;
      const loadNextLowBatch = () => {
        if (isCancelled || nextFrameNum > TOTAL_FRAMES) return;
        const end = Math.min(nextFrameNum + LOW_BATCH_SIZE - 1, TOTAL_FRAMES);
        for (let num = nextFrameNum; num <= end; num++) {
          const arrIdx = num - 1;
          const numStr = String(num).padStart(3, '0');
          const img = new Image();
          img.decoding = 'async';
          let settled = false;
          const finish = (ok) => {
            if (settled || isCancelled) return;
            settled = true;
            if (ok) lowFramesRef.current[arrIdx] = img;
            onLowFrameSettled();
          };
          img.onload = () => finish(true);
          img.onerror = () => finish(false);
          img.src = `/video-frames-low/frame_${numStr}.webp?v=2`;
          if (img.complete && img.naturalWidth !== 0) {
            finish(true);
          }
        }
        nextFrameNum = end + 1;
        if (nextFrameNum <= TOTAL_FRAMES) {
          lowBatchTimer = setTimeout(loadNextLowBatch, 18);
        }
      };
      lowBatchTimer = setTimeout(loadNextLowBatch, 35);
    };

    // --- STEP 1: Priority-1 Standalone First-Frame Paint (< 50ms) ---
    const firstImg = new Image();
    firstImg.decoding = 'async';
    let firstHandled = false;
    const onFirstDone = () => {
      if (firstHandled || isCancelled) return;
      firstHandled = true;
      lowFramesRef.current[0] = firstImg;
      if (ctx) drawCoverImage(ctx, firstImg);
      emitProgress(5);
      startLowBatchStream();
    };
    firstImg.onload = onFirstDone;
    firstImg.onerror = () => {
      if (!firstHandled && !isCancelled) {
        firstHandled = true;
        startLowBatchStream();
      }
    };
    firstImg.src = '/video-frames-low/frame_001.webp?v=2';
    if (firstImg.complete && firstImg.naturalWidth !== 0) {
      onFirstDone();
    }

    // Scroll Progress Mapper (Zero React setState unless activeSlide index flips)
    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);

      let activeSlide = 0;
      let opacity = 0;
      let targetFrame = 0;
      let bgOverlay = 0;

      if (progress <= 0.07) {
        activeSlide = 0;
        targetFrame = 0;
        opacity = progress <= 0.02 ? 1 : 1 - (progress - 0.02) / 0.05;
        bgOverlay = opacity * 0.85;
      } else if (progress > 0.07 && progress < 0.62) {
        activeSlide = 0;
        opacity = 0;
        bgOverlay = 0;
        const videoRatio = Math.min((progress - 0.07) / 0.55, 1);
        targetFrame = videoRatio * (TOTAL_FRAMES - 1);
      } else if (progress >= 0.62 && progress <= 0.81) {
        activeSlide = 1;
        targetFrame = TOTAL_FRAMES - 1;
        if (progress < 0.69) {
          opacity = (progress - 0.62) / 0.07;
          bgOverlay = opacity * 0.92;
        } else if (progress <= 0.75) {
          opacity = 1;
          bgOverlay = 0.92;
        } else {
          opacity = 1 - (progress - 0.75) / 0.06;
          bgOverlay = 0.92;
        }
      } else {
        activeSlide = 2;
        targetFrame = TOTAL_FRAMES - 1;
        bgOverlay = 0.92;
        opacity = progress < 0.91 ? (progress - 0.81) / 0.10 : 1;
      }

      targetFrameFloatRef.current = targetFrame;
      targetContentOpacityRef.current = Math.min(Math.max(opacity, 0), 1);
      targetBgOverlayRef.current = Math.min(Math.max(bgOverlay, 0), 0.95);

      if (activeSlide !== activeSlideRef.current) {
        activeSlideRef.current = activeSlide;
        setCurrentSlide(activeSlide);
      }
    };

    // --- 60FPS Inertial LERP Render Loop (Dual-Tier HD || Low Upgrade) ---
    let lastDrawnIdx = -1;
    let lastDrawnTier = 0; // 1 = low, 2 = hd

    const handleResize = () => {
      syncCanvasSize();
      lastDrawnIdx = -1; // Force immediate redraw at new viewport dimensions
    };

    const renderLoop = () => {
      if (isCancelled) return;

      // Inertial LERP smoothing (Decode physics)
      currentFrameFloatRef.current += (targetFrameFloatRef.current - currentFrameFloatRef.current) * 0.18;
      currentContentOpacityRef.current += (targetContentOpacityRef.current - currentContentOpacityRef.current) * 0.22;
      currentBgOverlayRef.current += (targetBgOverlayRef.current - currentBgOverlayRef.current) * 0.22;

      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrameFloatRef.current)));
      const hdImg = hdFramesRef.current[frameIdx];
      const lowImg = lowFramesRef.current[frameIdx] || lowFramesRef.current[0];

      const chosenImg = (hdImg && hdImg.complete && hdImg.naturalWidth) ? hdImg : lowImg;
      const chosenTier = chosenImg === hdImg ? 2 : 1;

      if (ctx && chosenImg && (frameIdx !== lastDrawnIdx || chosenTier !== lastDrawnTier)) {
        drawCoverImage(ctx, chosenImg);
        lastDrawnIdx = frameIdx;
        lastDrawnTier = chosenTier;
      }

      // Direct GPU-composited DOM updates (zero React re-renders per frame)
      const cOp = currentContentOpacityRef.current;
      const bOp = currentBgOverlayRef.current;

      if (overlayRef.current) {
        overlayRef.current.style.opacity = bOp.toFixed(3);
      }
      if (contentGridRef.current) {
        contentGridRef.current.style.opacity = cOp.toFixed(3);
        contentGridRef.current.style.transform = `translate3d(0, ${((1 - cOp) * 20).toFixed(1)}px, 0)`;
        contentGridRef.current.style.pointerEvents = cOp > 0.3 ? 'auto' : 'none';
      }
      const glowOpStr = cOp.toFixed(3);
      if (glowOrangeRef.current) glowOrangeRef.current.style.opacity = glowOpStr;
      if (glowRustRef.current) glowRustRef.current.style.opacity = glowOpStr;
      if (crossTopRef.current) crossTopRef.current.style.opacity = glowOpStr;
      if (crossBottomRef.current) crossBottomRef.current.style.opacity = glowOpStr;
      if (scrollPromptRef.current) {
        scrollPromptRef.current.style.opacity = (cOp < 0.2 ? 0.9 : 0.4 * cOp).toFixed(3);
      }

      animFrameId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      isCancelled = true;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (lowBatchTimer) clearTimeout(lowBatchTimer);
      if (hdBatchTimer) clearTimeout(hdBatchTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="hero-scroll-wrapper" style={{ position: 'relative', height: '420vh' }}>
      <section id="home" className="hero-section hero-sticky-container" style={{ position: 'sticky', top: 0, width: '100%', overflow: 'hidden', zIndex: 1 }}>
        {/* Canvas Scrollytelling Layer */}
        <div className="hero-video-container">
          <canvas ref={canvasRef} className="hero-background-canvas" />
          <div
            ref={overlayRef}
            className="hero-slideshow-overlay"
            style={{ opacity: 0.85, willChange: 'opacity' }}
          />
        </div>

        {/* Ambient Vector Glows */}
        <div ref={glowOrangeRef} className="vector-glow vector-glow-orange" style={{ top: '5%', right: '10%', zIndex: 1 }} />
        <div ref={glowRustRef} className="vector-glow vector-glow-rust" style={{ bottom: '15%', left: '5%', zIndex: 1 }} />
        <div ref={crossTopRef} className="vector-grid-crosshair" style={{ top: '15%', left: '10%', zIndex: 1 }} />
        <div ref={crossBottomRef} className="vector-grid-crosshair" style={{ bottom: '20%', right: '15%', zIndex: 1 }} />

        {/* Hero Content Grid */}
        <div
          ref={contentGridRef}
          className="container hero-grid"
          style={{
            position: 'relative',
            zIndex: 2,
            willChange: 'opacity, transform'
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
                    decoding="async"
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
          ref={scrollPromptRef}
          className="hero-scroll-prompt"
          style={{
            position: 'absolute',
            bottom: '25px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            textAlign: 'center',
            color: 'var(--color-brand-light)',
            pointerEvents: 'none',
            willChange: 'opacity'
          }}
        >
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600, marginBottom: '4px', textShadow: '0 2px 10px rgba(20, 40, 24, 0.85)' }}>
            Scroll to Explore Story
          </div>
          <div className="scroll-arrow-anim" style={{ fontSize: '1.1rem' }}>↓</div>
        </div>
      </section>
    </div>
  );
}
