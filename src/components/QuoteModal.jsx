import React, { useState, useEffect, useRef } from 'react';
import { useQuoteModal } from '../context/QuoteModalContext';
import { trackLeadConversion, trackWhatsAppClick, buildWhatsAppEnquiryUrl } from '../utils/analytics';
import SecurityCaptcha from './SecurityCaptcha';

const concreteGrades = [
  'M7.5', 'M10', 'M15', 'M20', 'M25',
  'M30', 'M35', 'M40', 'M45', 'M50', 'M60', 'M90'
];

export default function QuoteModal() {
  const { isOpen, prefillData, closeQuoteModal } = useQuoteModal();
  const dialogRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    grade: 'M25',
    quantity: '',
    address: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [captchaData, setCaptchaData] = useState({});
  const [captchaSeed, setCaptchaSeed] = useState(0);

  // Sync prefill data when modal opens (e.g. from MixCalculator)
  useEffect(() => {
    if (isOpen) {
      setStatus(null);
      setSubmittedLead(null);
      if (prefillData) {
        setFormData((prev) => ({
          ...prev,
          quantity: prefillData.volume !== undefined ? prefillData.volume : prev.quantity,
          grade: prefillData.grade || prev.grade || 'M25',
          message: prefillData.notes || prev.message || ''
        }));
      }
    }
  }, [isOpen, prefillData]);

  // Lock background scroll & close on ESC
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeQuoteModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeQuoteModal]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    if (!formData.name || !formData.phone || !formData.grade || !formData.quantity || !formData.address) {
      setStatus({
        type: 'error',
        text: 'Please fill in all required fields (Name, Phone, Grade, Quantity, Address).'
      });
      setLoading(false);
      return;
    }

    if (captchaData.isTurnstile && !captchaData.turnstileToken) {
      setStatus({ type: 'error', text: 'Please complete the human verification check.' });
      setLoading(false);
      return;
    }
    if (!captchaData.isTurnstile && !captchaData.captchaAnswer) {
      setStatus({ type: 'error', text: 'Please enter the security check answer.' });
      setLoading(false);
      return;
    }

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('phone', formData.phone);
      payload.append('email', formData.email);
      payload.append('grade', formData.grade);
      payload.append('quantity', formData.quantity);
      payload.append('address', formData.address);
      payload.append('message', formData.message);
      payload.append('website_url', captchaData.websiteUrl || '');
      payload.append('captcha_token', captchaData.captchaToken || '');
      payload.append('captcha_answer', captchaData.captchaAnswer || '');
      payload.append('cf_turnstile_response', captchaData.turnstileToken || '');

      const response = await fetch('/api/contact.php', {
        method: 'POST',
        body: payload
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        const snapshot = { ...formData };
        trackLeadConversion({
          source: 'quote_modal',
          grade: snapshot.grade,
          quantity: snapshot.quantity
        });
        setSubmittedLead({
          ...snapshot,
          successMessage: result.message || 'Thank you! Your quote enquiry has been received.'
        });
        setStatus(null);
        setFormData({
          name: '',
          phone: '',
          email: '',
          grade: 'M25',
          quantity: '',
          address: '',
          message: ''
        });
        if (dialogRef.current) {
          dialogRef.current.scrollTop = 0;
        }
      } else {
        setStatus({
          type: 'error',
          text: result.message || 'Failed to send your request. Please try calling us directly.'
        });
      }
    } catch (err) {
      console.error('Quote modal submission error:', err);
      setStatus({
        type: 'error',
        text: 'A connection error occurred. Please check your network or call us at +91 75502 53167.'
      });
    } finally {
      setCaptchaSeed((s) => s + 1);
      setLoading(false);
    }
  };

  return (
    <div
      className="quote-modal-backdrop"
      onClick={closeQuoteModal}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div
        ref={dialogRef}
        className="quote-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <div className="quote-modal-topbar">
          <div className="quote-modal-header" style={{ marginBottom: 0, paddingRight: 0 }}>
            <h3 id="quote-modal-title">
              Request a <span>Free Quote</span>
            </h3>
            {!submittedLead && (
              <p>
                Share your concrete grade, volume, and site location. Our plant sales engineers will respond promptly.
              </p>
            )}
          </div>
          <button
            type="button"
            className="quote-modal-close"
            onClick={closeQuoteModal}
            aria-label="Close quote popup"
          >
            ✕
          </button>
        </div>

        {submittedLead ? (
          <div
            style={{
              marginTop: '1.25rem',
              padding: '1.6rem 1.4rem',
              borderRadius: 'var(--radius-md)',
              background: '#F4F8F2',
              border: '1px solid rgba(43, 66, 38, 0.22)',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: '#2B4226',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 700,
                marginBottom: '0.85rem'
              }}
            >
              ✓
            </div>
            <h4 style={{ fontSize: '1.25rem', color: '#2B4226', marginBottom: '0.4rem' }}>
              Enquiry Received!
            </h4>
            <p style={{ fontSize: '0.93rem', color: 'var(--color-text-sub)', marginBottom: '1rem' }}>
              {submittedLead.successMessage} For fastest dispatch scheduling, you can also call us or send your enquiry details directly on WhatsApp below:
            </p>

            <div
              style={{
                display: 'inline-block',
                padding: '0.4rem 0.9rem',
                borderRadius: '999px',
                background: '#FFFFFF',
                border: '1px solid var(--color-border)',
                fontSize: '0.84rem',
                fontWeight: 600,
                color: '#2B4226',
                marginBottom: '1.35rem'
              }}
            >
              Grade {submittedLead.grade} • {submittedLead.quantity} Cu.m • {submittedLead.name}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <button
                type="button"
                className="cta-button"
                style={{
                  width: '100%',
                  background: '#25D366',
                  borderColor: '#25D366',
                  color: '#FFFFFF',
                  justifyContent: 'center'
                }}
                onClick={() => {
                  trackWhatsAppClick('quote_modal_post_submit');
                  window.open(buildWhatsAppEnquiryUrl(submittedLead), '_blank', 'noopener,noreferrer');
                }}
              >
                Send Details on WhatsApp
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem' }}>
                <a
                  href="tel:+917550253167"
                  className="cta-button"
                  style={{
                    width: '100%',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  Call +91 75502 53167
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ width: '100%' }}
                  onClick={closeQuoteModal}
                >
                  Close
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedLead(null)}
                style={{
                  marginTop: '0.25rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-sub)',
                  fontSize: '0.84rem',
                  textDecoration: 'underline',
                  cursor: 'pointer'
                }}
              >
                Submit another quote request
              </button>
            </div>
          </div>
        ) : (
          <>
            {status && (
              <div className={`form-alert ${status.type}`} style={{ marginTop: '1.1rem' }}>
                {status.type === 'success' ? 'Success: ' : 'Error: '} {status.text}
              </div>
            )}

            <form className="contact-form quote-modal-form" onSubmit={handleSubmit} style={{ marginTop: '1.25rem' }}>
              <div className="form-group">
                <label htmlFor="modal-name">Full Name *</label>
                <input
                  type="text"
                  id="modal-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-phone">Phone Number *</label>
                <input
                  type="tel"
                  id="modal-phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g., 9876543210"
                  disabled={loading}
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="modal-email">Email Address</label>
                <input
                  type="email"
                  id="modal-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., mail@example.com"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-grade">Concrete Grade *</label>
                <select
                  id="modal-grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  disabled={loading}
                >
                  {concreteGrades.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="modal-quantity">Quantity (Cu.m) *</label>
                <input
                  type="number"
                  id="modal-quantity"
                  name="quantity"
                  required
                  min="0.5"
                  step="0.5"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="Volume required"
                  disabled={loading}
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="modal-address">Delivery / Site Address *</label>
                <input
                  type="text"
                  id="modal-address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter delivery site address in Chennai"
                  disabled={loading}
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="modal-message">Enquiry Details / Notes</label>
                <textarea
                  id="modal-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any additional details or timing requirements..."
                  disabled={loading}
                />
              </div>

              <div className="form-group full-width">
                <SecurityCaptcha
                  onChange={setCaptchaData}
                  refreshSeed={captchaSeed}
                  disabled={loading}
                />
              </div>

              <div className="form-submit-row quote-modal-actions">
                <a href="tel:+917550253167" className="btn-secondary">
                  Call: +91 75502 53167
                </a>
                <button
                  type="submit"
                  className="cta-button"
                  disabled={loading}
                  style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Submitting...' : 'Submit Quote Request'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
