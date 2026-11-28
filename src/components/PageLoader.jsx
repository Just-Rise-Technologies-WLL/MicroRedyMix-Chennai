import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.webp';

export default function PageLoader() {
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);
  const [displayPct, setDisplayPct] = useState(0);

  const targetPctRef = useRef(location.pathname === '/' ? (window.__heroLoadProgress || 8) : 100);
  const currentPctRef = useRef(0);

  useEffect(() => {
    let rafId = null;
    let fadeTimer = null;
    let removeTimer = null;
    let dismissed = false;

    const triggerDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      targetPctRef.current = 100;
      fadeTimer = setTimeout(() => setFade(true), 220);
      removeTimer = setTimeout(() => setVisible(false), 720);
    };

    const onProgress = (e) => {
      targetPctRef.current = Math.max(targetPctRef.current, e.detail || 0);
    };

    const onReady = () => {
      triggerDismiss();
    };

    if (location.pathname === '/') {
      if (window.__heroLoadReady) {
        triggerDismiss();
      } else {
        window.addEventListener('hero-load-progress', onProgress);
        window.addEventListener('hero-load-ready', onReady);
      }
    } else {
      // Sub-pages without Hero canvas unlock swiftly
      targetPctRef.current = 100;
      setTimeout(triggerDismiss, 450);
    }

    // Silky RAF LERP progress bar glide (0% -> 100%)
    const animateProgress = () => {
      currentPctRef.current += (targetPctRef.current - currentPctRef.current) * 0.18;
      const rounded = Math.min(100, Math.round(currentPctRef.current));
      setDisplayPct((prev) => (prev !== rounded ? rounded : prev));
      if (!dismissed || rounded < 100) {
        rafId = requestAnimationFrame(animateProgress);
      }
    };
    rafId = requestAnimationFrame(animateProgress);

    // Safety fallback (2.6s max)
    const maxWait = setTimeout(triggerDismiss, 2600);

    return () => {
      window.removeEventListener('hero-load-progress', onProgress);
      window.removeEventListener('hero-load-ready', onReady);
      if (rafId) cancelAnimationFrame(rafId);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
      clearTimeout(maxWait);
    };
  }, [location.pathname]);

  if (!visible) return null;

  return (
    <div className={`page-loader ${fade ? 'fade-out' : ''}`}>
      <div className="loader-logo-container">
        <img src={logoImg} alt="Micro ReadyMix Concrete Logo" className="loader-logo" decoding="async" />
      </div>
      <div className="loader-text">Loading Strength • {displayPct}%</div>
      <div className="loader-bar-bg">
        <div
          className="loader-bar-fill"
          style={{ width: `${displayPct}%`, animation: 'none', transition: 'width 0.08s linear' }}
        />
      </div>
    </div>
  );
}
