import React, { useState, useEffect } from 'react';
import { trackLeadConversion, trackWhatsAppClick } from '../utils/analytics';
import SecurityCaptcha from './SecurityCaptcha';

export default function WhatsAppWidget() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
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
      // Mobile redirects directly to WhatsApp
      trackWhatsAppClick('mobile_floating_button');
      window.open('https://wa.me/917550253167?text=Hi%2C%20I%20am%20interested%20in%20Micro%20ReadyMix%20Concrete.', '_blank', 'noopener,noreferrer');
    } else {
      // Desktop opens/closes the chat-bot form widget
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
      payload.append('message', formData.message);
      payload.append('email', 'microconcrete21@gmail.com'); // standard destination backup flag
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
        trackLeadConversion({ source: 'whatsapp_widget' });
        setSuccess(true);
        setFormData({ name: '', phone: '', message: '' });
        setFile(null);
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
            <button className="widget-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="widget-body" data-lenis-prevent>
            <div className="widget-bubble-bot">
              Hi! Let us know your requirements. You can upload floor plans or drawings to get an accurate estimate quickly.
            </div>

            {success ? (
              <div className="widget-success-box">
                Thank you! Your details and files have been sent. For an immediate response, please call us directly at <strong>+91-7550253167</strong> or click below to chat on WhatsApp.
                <button 
                  className="cta-button"
                  style={{ width: '100%', marginTop: '0.75rem', background: '#25D366', color: '#FFFFFF' }}
                  onClick={() => {
                    trackWhatsAppClick('widget_post_submit');
                    window.open('https://wa.me/917550253167?text=Hi%2C%20I%20have%20submitted%20my%20details%20and%20files.', '_blank', 'noopener,noreferrer');
                  }}
                >
                  Chat on WhatsApp
                </button>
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
                    placeholder="Phone number"
                    disabled={loading}
                  />
                </div>

                <div className="widget-form-group">
                  <label htmlFor="widget-message">Requirements / Notes</label>
                  <textarea
                    id="widget-message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter grade details, volume, or location..."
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
