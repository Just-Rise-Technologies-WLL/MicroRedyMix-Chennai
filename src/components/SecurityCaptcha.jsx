import React, { useState, useEffect, useRef, useCallback } from 'react';

function getTurnstileSiteKey() {
  const runtime = (typeof window !== 'undefined' && window.__MRM_TRACKING__) || {};
  const env = import.meta.env || {};
  const key = runtime.turnstileSiteKey || env.VITE_TURNSTILE_SITE_KEY || '';
  return typeof key === 'string' ? key.trim() : '';
}

export default function SecurityCaptcha({ onChange, refreshSeed = 0, compact = false, disabled = false }) {
  const turnstileSiteKey = getTurnstileSiteKey();
  const isTurnstile = Boolean(turnstileSiteKey);

  const [websiteUrl, setWebsiteUrl] = useState('');
  const [question, setQuestion] = useState('Loading...');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [loadingChallenge, setLoadingChallenge] = useState(false);

  const turnstileContainerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (typeof onChangeRef.current === 'function') {
      onChangeRef.current({
        isTurnstile,
        websiteUrl,
        captchaToken,
        captchaAnswer,
        turnstileToken
      });
    }
  }, [isTurnstile, websiteUrl, captchaToken, captchaAnswer, turnstileToken]);

  const fetchMathChallenge = useCallback(async () => {
    setLoadingChallenge(true);
    setCaptchaAnswer('');
    try {
      const res = await fetch(`/api/contact.php?action=challenge&_t=${Date.now()}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data && data.status === 'ok' && data.token) {
          setQuestion(data.question);
          setCaptchaToken(data.token);
          setLoadingChallenge(false);
          return;
        }
      }
      throw new Error('Local Vite dev preview fallback');
    } catch {
      // Graceful UI preview fallback when running `vite` locally without PHP
      const a = Math.floor(Math.random() * 7) + 2;
      const b = Math.floor(Math.random() * 7) + 1;
      setQuestion(`${a} + ${b} = ?`);
      setCaptchaToken('local.preview.token');
    } finally {
      setLoadingChallenge(false);
    }
  }, []);

  // Mode B: Self-hosted HMAC challenge loader
  useEffect(() => {
    if (!isTurnstile) {
      fetchMathChallenge();
    }
  }, [isTurnstile, refreshSeed, fetchMathChallenge]);

  // Mode A: Cloudflare Turnstile widget loader
  useEffect(() => {
    if (!isTurnstile || typeof window === 'undefined') return;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
      if (widgetIdRef.current !== null) {
        try {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken('');
          return;
        } catch {
          widgetIdRef.current = null;
        }
      }
      widgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: turnstileSiteKey,
        theme: 'light',
        size: compact ? 'compact' : 'normal',
        callback: (token) => setTurnstileToken(token || ''),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken('')
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.querySelector('script[data-mrm-turnstile="1"]');
      if (existing) {
        existing.addEventListener('load', renderWidget, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.setAttribute('data-mrm-turnstile', '1');
        script.onload = renderWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [isTurnstile, turnstileSiteKey, compact, refreshSeed]);

  return (
    <div style={{ width: '100%' }}>
      {/* Invisible Honeypot Field — Traps automated form spam bots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          opacity: 0,
          pointerEvents: 'none'
        }}
      >
        <label htmlFor={`mrm-hp-${compact ? 'w' : 'f'}`}>Leave this field empty</label>
        <input
          type="text"
          id={`mrm-hp-${compact ? 'w' : 'f'}`}
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      {isTurnstile ? (
        <div
          ref={turnstileContainerRef}
          style={{ display: 'flex', justifyContent: 'flex-start', minHeight: compact ? '65px' : '66px' }}
        />
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: compact ? '0.45rem' : '0.75rem',
            padding: compact ? '0.55rem 0.7rem' : '0.7rem 0.95rem',
            borderRadius: 'var(--radius-sm)',
            background: '#F4F8F2',
            border: '1px solid rgba(43, 66, 38, 0.22)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2B4226" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span style={{ fontSize: compact ? '0.78rem' : '0.86rem', fontWeight: 600, color: '#2B4226' }}>
              Human Check:
            </span>
            <strong
              style={{
                fontSize: compact ? '0.84rem' : '0.94rem',
                color: '#F78C2A',
                background: '#FFFFFF',
                padding: '0.18rem 0.5rem',
                borderRadius: '6px',
                border: '1px solid rgba(43, 66, 38, 0.16)',
                letterSpacing: '0.4px'
              }}
            >
              {loadingChallenge ? '...' : question}
            </strong>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <input
              type="number"
              inputMode="numeric"
              required
              disabled={disabled || loadingChallenge}
              value={captchaAnswer}
              onChange={(e) => setCaptchaAnswer(e.target.value)}
              placeholder="Ans"
              aria-label={`Security check: ${question}`}
              style={{
                width: compact ? '66px' : '78px',
                padding: compact ? '0.35rem 0.45rem' : '0.42rem 0.55rem',
                borderRadius: '6px',
                border: '1px solid rgba(43, 66, 38, 0.3)',
                background: '#FFFFFF',
                color: '#1D2E1B',
                fontWeight: 700,
                fontSize: compact ? '0.85rem' : '0.92rem',
                textAlign: 'center',
                outline: 'none'
              }}
            />
            <button
              type="button"
              onClick={fetchMathChallenge}
              disabled={disabled || loadingChallenge}
              title="New security question"
              aria-label="Refresh security question"
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(43, 66, 38, 0.22)',
                color: '#2B4226',
                borderRadius: '6px',
                width: compact ? '30px' : '34px',
                height: compact ? '30px' : '34px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ↻
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
