const SITE_ORIGIN = 'https://microreadymixconcrete.com';

export const ROUTE_SEO = {
  '/': {
    title: 'Micro ReadyMix Concrete | RMC Supplier in Chennai, Tiruvallur, Kanchipuram & Chengalpattu',
    description:
      'ISO 9001:2015 certified Ready-Mix Concrete (RMC) manufacturer supplying Chennai, Tiruvallur, Kanchipuram (Sriperumbudur & Oragadam), and Chengalpattu (Tambaram, GST Road & OMR). Dual Schwing Stetter plants in Poonamallee & Mambakkam.'
  },
  '/about': {
    title: 'About Us | Micro ReadyMix Concrete (Chennai, Tiruvallur, Kanchipuram & Chengalpattu)',
    description:
      'ISO 9001:2015 certified ready-mix concrete manufacturer operating Unit I in Poonamallee and Unit II in Mambakkam, serving Chennai, Tiruvallur, Kanchipuram, and Chengalpattu Districts.'
  },
  '/products': {
    title: 'Concrete Grades (M7.5–M90) & Specialized RMC Solutions | Micro ReadyMix Concrete',
    description:
      'Explore IS-certified ready-mix concrete grades from M7.5 to M90, Self-Compacting Concrete (SCC), Fiber-Reinforced, Waterproof, and High-Early-Strength concrete across Greater Chennai.'
  },
  '/calculator': {
    title: 'Ready-Mix Concrete Volume Calculator (m³, CFT, yd³) | Micro ReadyMix Concrete',
    description:
      'Calculate accurate ready-mix concrete volume in Cubic Meters (Cu.m), Cubic Feet (CFT), and Cubic Yards for slabs, footings, columns, circular rings, curbs, and IS 456 RCC staircases.'
  },
  '/infrastructure': {
    title: 'Batching Plants, 18 Transit Mixers & 400m Line Pumps | Micro ReadyMix Concrete',
    description:
      'Discover our automated 60 Cu.m/hr Schwing Stetter MI-T batching plants, 18 GPS-tracked Ashok Leyland transit mixers, Aimil testing laboratory, and 400m high-reach concrete line pumps.'
  },
  '/contact': {
    title: 'Contact Us & Request RMC Quote | Micro ReadyMix Concrete (Chennai & Surrounding Districts)',
    description:
      'Contact Micro ReadyMix Concrete for instant RMC pricing across Chennai, Tiruvallur, Kanchipuram & Chengalpattu. Call +91 75502 53167, Unit I (+91 89258 66400), or Unit II (+91 89258 66391).'
  },
  '/areas/chennai': {
    title: 'Ready-Mix Concrete (RMC) Supplier in Chennai | Micro ReadyMix Concrete',
    description:
      'ISO 9001:2015 certified RMC supplier in Chennai covering Anna Nagar, Porur, Guindy, Ambattur, Velachery, Adyar, OMR & ECR. M7.5–M90 grades, 18 GPS mixers, and 400m line pumping.'
  },
  '/areas/tiruvallur': {
    title: 'Ready-Mix Concrete Supplier in Tiruvallur (Thiruvallur) & Avadi | Micro ReadyMix',
    description:
      'Fast RMC delivery across Tiruvallur (Thiruvallur) District from our Unit I Poonamallee plant (+91 89258 66400). Supplying Avadi, Thirumazhisai, Kakkalur SIPCOT, Pattabiram, Red Hills & Mappedu.'
  },
  '/areas/kanchipuram': {
    title: 'Ready-Mix Concrete Supplier in Kanchipuram, Sriperumbudur & Oragadam | Micro ReadyMix',
    description:
      'Industrial & residential RMC supplier for Kanchipuram District, Sriperumbudur SIPCOT, Oragadam, Irungattukottai, Sunguvarchatram & Kundrathur. IS-certified M7.5–M90 & Fiber-Reinforced mixes.'
  },
  '/areas/chengalpattu': {
    title: 'Ready-Mix Concrete Supplier in Chengalpattu, Tambaram & OMR | Micro ReadyMix',
    description:
      'Direct in-district RMC dispatch from Unit II Mambakkam (+91 89258 66391) across Chengalpattu, Tambaram, Vandalur, Guduvancheri, Maraimalai Nagar SIPCOT, Kelambakkam, Siruseri OMR & ECR.'
  }
};

function getTrackingConfig() {
  const runtime = (typeof window !== 'undefined' && window.__MRM_TRACKING__) || {};
  const env = import.meta.env || {};
  const clean = (val) => (typeof val === 'string' ? val.trim() : '');

  return {
    gaId: clean(runtime.gaId || env.VITE_GA_ID),
    gtmId: clean(runtime.gtmId || env.VITE_GTM_ID),
    gadsId: clean(runtime.gadsId || env.VITE_GADS_ID),
    gadsLeadLabel: clean(runtime.gadsLeadLabel || env.VITE_GADS_LEAD_LABEL),
    fbPixelId: clean(runtime.fbPixelId || env.VITE_FB_PIXEL_ID),
    clarityId: clean(runtime.clarityId || env.VITE_CLARITY_ID),
    gscVerification: clean(runtime.gscVerification || env.VITE_GSC_VERIFICATION),
    fbDomainVerification: clean(runtime.fbDomainVerification || env.VITE_FB_DOMAIN_VERIFICATION)
  };
}

function upsertMeta(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

let isInitialized = false;
let hasTrackedInitialHeadPageView = false;

export function initAnalytics() {
  if (typeof window === 'undefined' || isInitialized) return;
  isInitialized = true;

  const cfg = getTrackingConfig();
  window.dataLayer = window.dataLayer || [];

  // 1. Search Console & Meta Business Domain Verification meta tags
  if (cfg.gscVerification) {
    upsertMeta('meta[name="google-site-verification"]', 'name', 'google-site-verification', cfg.gscVerification);
  }
  if (cfg.fbDomainVerification) {
    upsertMeta('meta[name="facebook-domain-verification"]', 'name', 'facebook-domain-verification', cfg.fbDomainVerification);
  }

  // 2. Google Analytics 4 (GA4) & Google Ads (gtag.js)
  const primaryGtagId = cfg.gaId || cfg.gadsId;
  if (primaryGtagId) {
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const gtagScript = document.createElement('script');
      gtagScript.async = true;
      gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
      document.head.appendChild(gtagScript);
    }

    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };
    window.gtag('js', new Date());

    if (cfg.gaId && !document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${cfg.gaId}"]`)) {
      // Disable auto page_view only when dynamically injected
      window.gtag('config', cfg.gaId, { send_page_view: false });
    }
    if (cfg.gadsId) {
      window.gtag('config', cfg.gadsId);
    }
  }

  // 3. Google Tag Manager (GTM) — skip duplicate injection if already placed in index.html <head>
  if (cfg.gtmId && !document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${cfg.gtmId}"]`)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cfg.gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  // 4. Meta / Facebook Pixel
  if (cfg.fbPixelId && !window.fbq) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', cfg.fbPixelId);
  }

  // 5. Microsoft Clarity (Optional Heatmaps & Session Replay)
  if (cfg.clarityId && !window.clarity) {
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    const clarityScript = document.createElement('script');
    clarityScript.async = true;
    clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(cfg.clarityId)}`;
    document.head.appendChild(clarityScript);
  }

  // 6. Global High-Intent Link Delegation (tel:, mailto:, brochure .pdf)
  document.addEventListener('click', (e) => {
    const anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';

    if (href.startsWith('tel:')) {
      const phone = href.replace('tel:', '').trim();
      trackCustomEvent('click_to_call', { phone_number: phone });
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { contact_method: 'phone', phone_number: phone });
      }
    } else if (href.startsWith('mailto:')) {
      const email = href.replace('mailto:', '').trim();
      trackCustomEvent('email_click', { email_address: email });
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { contact_method: 'email' });
      }
    } else if (href.toLowerCase().endsWith('.pdf')) {
      trackCustomEvent('brochure_download', { file_url: href });
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'ViewContent', {
          content_name: 'Micro ReadyMix Concrete Brochure PDF',
          content_type: 'product_brochure'
        });
      }
    }
  });
}

export function applyRouteSeoAndTrackPage(pathname = '/') {
  if (typeof window === 'undefined') return;

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const matchedSeo = ROUTE_SEO[normalizedPath];

  if (!matchedSeo) {
    // Unknown / 404 route: mark noindex so Google drops stale old-website URLs cleanly
    document.title = '404 — Page Not Found | Micro ReadyMix Concrete';
    upsertMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
    trackCustomEvent('page_not_found', { page_path: normalizedPath });
    return;
  }

  const seo = matchedSeo;
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath}`;

  // Restore indexable robots directive & update Canonical / Social OG Tags
  upsertMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  document.title = seo.title;
  upsertCanonical(canonicalUrl);
  upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  // Fire SPA PageView across GA4, GTM, and Meta Pixel (skip duplicate GA4 hit on initial load since <head> gtag config already sent it)
  if (typeof window.gtag === 'function') {
    if (hasTrackedInitialHeadPageView) {
      window.gtag('event', 'page_view', {
        page_title: seo.title,
        page_path: normalizedPath,
        page_location: canonicalUrl
      });
    } else {
      hasTrackedInitialHeadPageView = true;
    }
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_title: seo.title,
      page_path: normalizedPath,
      page_location: canonicalUrl
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'PageView');
  }
}

export function trackCustomEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackLeadConversion({ source = 'website_form', grade = '', quantity = '' } = {}) {
  if (typeof window === 'undefined') return;
  const cfg = getTrackingConfig();
  const numericQty = parseFloat(quantity) || 0;

  const payload = {
    lead_source: source,
    concrete_grade: grade || 'Unspecified',
    quantity_cum: numericQty,
    currency: 'INR'
  };

  // GA4 & GTM Lead Event
  trackCustomEvent('generate_lead', payload);

  // Google Ads Conversion Label (if configured)
  if (cfg.gadsLeadLabel && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', { send_to: cfg.gadsLeadLabel });
  }

  // Meta / Facebook Pixel Standard 'Lead' Event
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: source,
      content_category: grade || 'Ready-Mix Concrete',
      value: numericQty,
      currency: 'INR'
    });
  }
}

export function trackWhatsAppClick(source = 'floating_widget') {
  if (typeof window === 'undefined') return;
  trackCustomEvent('whatsapp_click', { whatsapp_source: source });
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { contact_method: 'whatsapp', source });
  }
}

export function trackCalculatorEstimate({ shape = 'slab', grade = 'M25', volume = 0 } = {}) {
  if (typeof window === 'undefined') return;
  trackCustomEvent('calculator_estimate', {
    structure_shape: shape,
    concrete_grade: grade,
    volume_cum: Number(volume) || 0
  });
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'CustomizeProduct', {
      content_name: `Mix Calculator - ${shape}`,
      content_category: grade,
      value: Number(volume) || 0,
      currency: 'INR'
    });
  }
}

export function buildWhatsAppEnquiryUrl({
  name = '',
  phone = '',
  email = '',
  grade = '',
  quantity = '',
  address = '',
  message = '',
  fileName = ''
} = {}) {
  const lines = [
    '*New Concrete Enquiry - Micro ReadyMix*',
    name ? `• *Name:* ${name}` : '',
    phone ? `• *Phone:* ${phone}` : '',
    email ? `• *Email:* ${email}` : '',
    grade ? `• *Grade:* ${grade}` : '',
    quantity ? `• *Quantity:* ${quantity} Cu.m` : '',
    address ? `• *Site Address:* ${address}` : '',
    message ? `• *Details:* ${message}` : '',
    fileName ? `• *Drawing File:* ${fileName} (sent via email)` : ''
  ].filter(Boolean);

  return `https://wa.me/917550253167?text=${encodeURIComponent(lines.join('\n'))}`;
}
