import React, { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Start fading out after 1.4s
    const fadeTimer = setTimeout(() => {
      setFade(true);
    }, 1400);

    // Completely remove component from DOM after 1.9s (0.5s fade transition)
    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`page-loader ${fade ? 'fade-out' : ''}`}>
      <div className="loader-logo-container">
        <img src={logoImg} alt="Micro ReadyMix Concrete Logo" className="loader-logo" />
      </div>
      <div className="loader-text">Loading Strength</div>
      <div className="loader-bar-bg">
        <div className="loader-bar-fill" />
      </div>
    </div>
  );
}
