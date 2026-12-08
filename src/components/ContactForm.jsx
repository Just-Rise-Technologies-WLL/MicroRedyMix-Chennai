import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackLeadConversion, trackWhatsAppClick, buildWhatsAppEnquiryUrl } from '../utils/analytics';
import SecurityCaptcha from './SecurityCaptcha';

const concreteGrades = [
  'M7.5', 'M10', 'M15', 'M20', 'M25',
  'M30', 'M35', 'M40', 'M45', 'M50', 'M60', 'M90'
];

export default function ContactForm() {
  const location = useLocation();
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

  useEffect(() => {
    document.title = "Contact Us & Request RMC Quote | Micro ReadyMix Concrete Chennai";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', "Contact Micro ReadyMix Concrete Chennai for instant RMC pricing. Call +91 75502 53167, Unit I Poonamallee (+91 89258 66400), or Unit II Mambakkam (+91 89258 66391).");
    }
  }, []);

  // Sync state values passed from MixCalculator redirection
  useEffect(() => {
    if (location.state) {
      const { volume, grade, notes } = location.state;
      setFormData((prev) => ({
        ...prev,
        quantity: volume || '',
        grade: grade || 'M25',
        message: notes || ''
      }));
    }
  }, [location.state]);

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
          source: 'contact_page',
          grade: snapshot.grade,
          quantity: snapshot.quantity
        });
        setSubmittedLead({
          ...snapshot,
          successMessage: result.message || 'Thank you! Your enquiry has been sent successfully.'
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
      } else {
        setStatus({
          type: 'error',
          text: result.message || 'Failed to send your request. Please try calling us directly.'
        });
      }
    } catch (err) {
      console.error('Submission error:', err);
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
    <section id="contact" style={{ position: 'relative' }}>
      <div className="vector-glow vector-glow-orange" style={{ bottom: '5%', left: '10%' }} />

      <div className="container">
        <div className="section-title reveal">
          <h2>Contact <span>Us</span></h2>
          <p>Get in touch with our sales and engineering team. Fill out the form or reach out via phone or email.</p>
        </div>

        <div className="contact-grid reveal">
          <div className="contact-info reveal-left delay-1">
            <div className="contact-details">
              <h3>Office &amp; Plants</h3>

              <div className="contact-info-block">
                <h4>Enquiry Hotline</h4>
                <p><a href="tel:+917550253167">+91 75502 53167</a></p>
              </div>

              <div className="contact-info-block">
                <h4>Email Enquiries</h4>
                <p><a href="mailto:info@microreadymixconcrete.com">info@microreadymixconcrete.com</a></p>
              </div>

              <div className="contact-info-block">
                <h4>Poonamallee Plant (Unit I)</h4>
                <p>Survey No: 183/1A, Sithukadu Village, Poonamallee Taluk, Chennai – 600076</p>
                <p style={{ marginTop: '0.35rem', fontWeight: '600' }}>
                  Phone: <a href="tel:+918925866400">+91 89258 66400</a>
                </p>
              </div>

              <div className="contact-info-block">
                <h4>Mambakkam Plant (Unit II)</h4>
                <p>S.F No: 280/1A, Medavakkam Main Road, Mambakkam, Vandalur Taluk, Chengalpattu District, Chennai - 600127</p>
                <p style={{ marginTop: '0.35rem', fontWeight: '600' }}>
                  Phone: <a href="tel:+918925866391">+91 89258 66391</a>
                </p>
              </div>
            </div>
          </div>

          <div className="form-box reveal-right delay-2">
            {submittedLead ? (
              <div
                style={{
                  padding: '2rem 1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: '#F4F8F2',
                  border: '1px solid rgba(43, 66, 38, 0.22)',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    background: '#2B4226',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.6rem',
                    fontWeight: 700,
                    marginBottom: '1rem'
                  }}
                >
                  ✓
                </div>
                <h3 style={{ color: '#2B4226', marginBottom: '0.5rem' }}>Enquiry Sent Successfully!</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-sub)', marginBottom: '1.1rem' }}>
                  {submittedLead.successMessage} For immediate assistance, you can also send your details on WhatsApp or call our enquiry desk directly:
                </p>

                <div
                  style={{
                    display: 'inline-block',
                    padding: '0.42rem 1rem',
                    borderRadius: '999px',
                    background: '#FFFFFF',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: '#2B4226',
                    marginBottom: '1.4rem'
                  }}
                >
                  Grade {submittedLead.grade} • {submittedLead.quantity} Cu.m • {submittedLead.name}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '420px', margin: '0 auto' }}>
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
                      trackWhatsAppClick('contact_page_post_submit');
                      window.open(buildWhatsAppEnquiryUrl(submittedLead), '_blank', 'noopener,noreferrer');
                    }}
                  >
                    Send Details on WhatsApp
                  </button>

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
                    onClick={() => setSubmittedLead(null)}
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                {status && (
                  <div className={`form-alert ${status.type}`}>
                    {status.type === 'success' ? 'Success: ' : 'Error: '} {status.text}
                  </div>
                )}

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., 9876543210"
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., mail@example.com"
                      disabled={loading}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label htmlFor="grade">Concrete Grade *</label>
                      <select
                        id="grade"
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
                      <label htmlFor="quantity">Quantity (Cu.m) *</label>
                      <input
                        type="number"
                        id="quantity"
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
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">Delivery / Site Address *</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter delivery site address in Chennai"
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="message">Enquiry Details / Notes</label>
                    <textarea
                      id="message"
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

                  <div className="form-submit-row">
                    <button
                      type="submit"
                      className="cta-button"
                      disabled={loading}
                      style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                    >
                      {loading ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
