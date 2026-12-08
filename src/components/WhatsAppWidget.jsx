import React, { useState, useEffect, useRef } from 'react';
import { trackLeadConversion, trackWhatsAppClick, buildWhatsAppEnquiryUrl } from '../utils/analytics';
import SecurityCaptcha from './SecurityCaptcha';

const concreteGrades = [
  'M7.5', 'M10', 'M15', 'M20', 'M25',
  'M30', 'M35', 'M40', 'M45', 'M50', 'M60', 'M90'
];

export default function WhatsAppWidget() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const bodyRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    grade: 'M25',
    quantity: '',
    address: '',
    message: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [captchaData, setCaptchaData] = useState({});
  const [captchaSeed, setCaptchaSeed] = useState(0);

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera;
      const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
      setIsMobile(mobileRegex.test(userAgent));
    };
    checkDevice();
  }, []);

  const handleFloatClick = () => {
    if (isMobile) {
      trackWhatsAppClick('mobile_floating_button');
      window.open('https://wa.me/917550253167?text=Hi%2C%20I%20am%20interested%20in%20Micro%20ReadyMix%20Concrete.', '_blank', 'noopener,noreferrer');
    } else {
      setIsOpen(!isOpen);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setErrorMsg('');
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];

      // 1. File size check (Max 10MB)
      const maxFileSize = 10 * 1024 * 1024;
      if (selectedFile.size > maxFileSize) {
        setErrorMsg('File size exceeds the 10MB limit.');
        e.target.value = null;
        setFile(null);
        return;
      }

      // 2. File extension check
      const allowedExtensions = ['pdf', 'dwg', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'xls', 'xlsx'];
      const fileExtension = selectedFile.name.split('.').pop().toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        setErrorMsg('Invalid format. Allowed: PDF, DWG, DOC, DOCX, XLS, XLSX, JPG, JPEG, PNG.');
        e.target.value = null;
        setFile(null);
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    if (!formData.name || !formData.phone) {
      setErrorMsg('Please enter both your name and phone number.');
      setLoading(false);
      return;
    }

    if (captchaData.isTurnstile && !captchaData.turnstileToken) {
      setErrorMsg('Please complete the human verification check.');
      setLoading(false);
      return;
    }
    if (!captchaData.isTurnstile && !captchaData.captchaAnswer) {
      setErrorMsg('Please solve the security math check.');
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
      if (file) {
        payload.append('attachment', file);
      }

      const response = await fetch('/api/contact.php', {
        method: 'POST',
        body: payload
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        const snapshot = {
          ...formData,
          fileName: file ? file.name : ''
        };
        trackLeadConversion({
          source: 'whatsapp_widget',
          grade: snapshot.grade,
          quantity: snapshot.quantity
        });
        setSubmittedLead(snapshot);
        setFormData({
          name: '',
          phone: '',
          email: '',
          grade: 'M25',
          quantity: '',
          address: '',
          message: ''
        });
        setFile(null);
        if (bodyRef.current) {
          bodyRef.current.scrollTop = 0;
        }
      } else {
        setErrorMsg(result.message || 'Failed to submit enquiry.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Please call +91 75502 53167 directly.');
    } finally {
      setCaptchaSeed((s) => s + 1);
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="whatsapp-float" onClick={handleFloatClick} title="Chat with us">
        <svg className="whatsapp-icon-svg" viewBox="0 0 448 512" aria-hidden="true">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
      </div>

      {/* PC Chat Widget Container */}
      {isOpen && (
        <div
          className="whatsapp-widget"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="widget-header">
            <div className="widget-header-info">
              <div className="widget-avatar">MC</div>
              <div>
                <div className="widget-title-text">Micro ReadyMix Support</div>
                <div className="widget-status-text">Online - Quick Quote</div>
              </div>
            </div>
            <button type="button" className="widget-close" onClick={() => setIsOpen(false)} aria-label="Close support chat">
              ✕
            </button>
          </div>

          <div ref={bodyRef} className="widget-body" data-lenis-prevent>
            <div className="widget-bubble-bot">
              Hi! Share your concrete grade, volume, and site location (or upload floor plans) for a quick estimate.
            </div>

            {submittedLead ? (
              <div className="widget-success-box" style={{ maxWidth: '100%', alignSelf: 'stretch' }}>
                <div style={{ fontWeight: 700, color: '#075E54', marginBottom: '0.35rem' }}>
                  ✓ Enquiry Sent Successfully!
                </div>
                <div style={{ fontSize: '0.84rem', lineHeight: 1.45, marginBottom: '0.75rem' }}>
                  Your details{submittedLead.fileName ? ` & file (${submittedLead.fileName})` : ''} have been emailed to our plant engineers. You can also send these details on WhatsApp or call us directly:
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="cta-button"
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.9rem',
                      fontSize: '0.85rem',
                      background: '#25D366',
                      borderColor: '#25D366',
                      color: '#FFFFFF',
                      justifyContent: 'center'
                    }}
                    onClick={() => {
                      trackWhatsAppClick('widget_post_submit');
                      window.open(buildWhatsAppEnquiryUrl(submittedLead), '_blank', 'noopener,noreferrer');
                    }}
                  >
                    Send Details on WhatsApp
                  </button>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <a
                      href="tel:+917550253167"
                      className="cta-button"
                      style={{
                        width: '100%',
                        padding: '0.55rem 0.5rem',
                        fontSize: '0.82rem',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      Call Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      style={{
                        width: '100%',
                        padding: '0.55rem 0.5rem',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(7, 94, 84, 0.3)',
                        background: '#FFFFFF',
                        color: '#075E54',
                        cursor: 'pointer'
                      }}
                    >
                      Close
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedLead(null)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#075E54',
                      fontSize: '0.78rem',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      marginTop: '0.15rem'
                    }}
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="widget-form" onSubmit={handleSubmit}>
                {errorMsg && (
                  <div style={{ color: 'var(--color-error)', fontSize: '0.8rem', fontWeight: '600' }}>
                    {errorMsg}
                  </div>
                )}

                <div className="widget-form-group">
                  <label htmlFor="widget-name">Full Name *</label>
                  <input
                    type="text"
                    id="widget-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="widget-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g., 9876543210"
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-email">Email Address</label>
                  <input
                    type="email"
                    id="widget-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g., mail@example.com"
                    disabled={loading}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  <div className="widget-form-group">
                    <label htmlFor="widget-grade">Concrete Grade</label>
                    <select
                      id="widget-grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleInputChange}
                      disabled={loading}
                    >
                      {concreteGrades.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div className="widget-form-group">
                    <label htmlFor="widget-quantity">Quantity (Cu.m)</label>
                    <input
                      type="number"
                      id="widget-quantity"
                      name="quantity"
                      min="0.5"
                      step="0.5"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="e.g., 15"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-address">Delivery / Site Address</label>
                  <input
                    type="text"
                    id="widget-address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Site area in Chennai"
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-message">Requirements / Notes</label>
                  <textarea
                    id="widget-message"
                    name="message"
                    rows="2"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Pour schedule, pump needed, or notes..."
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-file">Upload Drawing / Plan File</label>
                  <input
                    type="file"
                    id="widget-file"
                    onChange={handleFileChange}
                    accept=".pdf,.dwg,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx"
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <SecurityCaptcha
                    onChange={setCaptchaData}
                    refreshSeed={captchaSeed}
                    compact
                    disabled={loading}
                  />
                </div>

                <button type="submit" className="widget-submit" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
