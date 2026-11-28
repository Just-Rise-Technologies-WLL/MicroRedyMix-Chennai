import React, { useState, useEffect } from 'react';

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
      window.open('https://wa.me/918220796037?text=Hi%2C%20I%20am%20interested%20in%20Micro%20ReadyMix%20Concrete.', '_blank', 'noopener,noreferrer');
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

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('phone', formData.phone);
      payload.append('message', formData.message);
      payload.append('email', 'microconcrete21@gmail.com'); // standard destination backup flag
      if (file) {
        payload.append('attachment', file);
      }

      const response = await fetch('/api/contact.php', {
        method: 'POST',
        body: payload
      });

      const result = await response.json();

      if (response.ok && result.status === 'success') {
        setSuccess(true);
        setFormData({ name: '', phone: '', message: '' });
        setFile(null);
      } else {
        setErrorMsg(result.message || 'Failed to submit enquiry.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Please call +91 82207 96037 directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <div className="whatsapp-float" onClick={handleFloatClick} title="Chat with us">
        <svg className="whatsapp-icon-svg" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.805 1.453 5.4 0 9.792-4.35 9.795-9.699.002-2.593-1.002-5.03-2.834-6.865C16.52 2.21 14.095 1 11.517 1 6.12 1 1.727 5.35 1.724 10.7c-.002 1.782.476 3.52 1.385 5.085l-.995 3.633 3.933-.964z" />
          <path d="M16.822 13.62c-.26-.13-1.536-.758-1.77-.843-.235-.086-.407-.13-.578.13-.17.26-.66.843-.808 1.013-.15.17-.297.19-.558.06-.26-.13-1.1-.406-2.097-1.294-.775-.69-1.3-1.543-1.45-1.802-.15-.26-.016-.4-.147-.53-.118-.117-.26-.3-.39-.452-.13-.15-.175-.26-.263-.434-.088-.173-.044-.325-.022-.455.022-.13.175-.41.26-.54.088-.135.117-.225.175-.38.058-.15.03-.28-.01-.41-.04-.13-.407-1.012-.557-1.38-.146-.356-.295-.307-.407-.313-.105-.005-.226-.005-.347-.005-.12 0-.317.045-.483.225-.166.18-.633.62-.633 1.514 0 .894.65 1.758.74 1.88.09.123 1.28 1.954 3.102 2.742.434.188.773.3 1.037.383.437.14.834.12 1.15.073.35-.053 1.535-.627 1.75-1.233.214-.607.214-1.127.15-1.233-.064-.106-.234-.17-.495-.3z" />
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
                Thank you! Your details and files have been sent. For an immediate response, please call us directly at <strong>+91-8220796037</strong> or click below to chat on WhatsApp.
                <button 
                  className="cta-button"
                  style={{ width: '100%', marginTop: '0.75rem', background: '#25D366', color: '#FFFFFF' }}
                  onClick={() => window.open('https://wa.me/918220796037?text=Hi%2C%20I%20have%20submitted%20my%20details%20and%20files.', '_blank', 'noopener,noreferrer')}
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
