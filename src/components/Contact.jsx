import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MailCheck,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import './Contact.css';

const EMAIL_API_URL = import.meta.env.VITE_EMAIL_API_URL || '/api/contact';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Other / Custom Project',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address.';
      }
      return '';
    case 'phone': {
      if (!trimmed) return 'Please enter your phone or WhatsApp number.';
      if (!/^[+\d\s().-]+$/.test(trimmed)) {
        return 'Phone number can only contain digits, spaces, +, -, or parentheses.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return 'Please enter a valid 10-digit phone number.';
      }
      return '';
    }
    case 'service':
      if (!trimmed) return 'Please select a project type.';
      return '';
    case 'message':
      if (!trimmed) return 'Please tell us a little about your project.';
      if (trimmed.length < 15) {
        return 'Please provide at least 15 characters so we can understand your needs.';
      }
      return '';
    default:
      return '';
  }
}

export function Contact({ prefillRequest }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const autoFocusedNameRef = useRef(false);

  useEffect(() => {
    if (!prefillRequest) return;

    if (prefillRequest.resetSuccess || prefillRequest.service || prefillRequest.note) {
      setSubmittedData(null);
      setSubmitError('');
    }

    if (prefillRequest.service || prefillRequest.note) {
      setFormData((prev) => ({
        ...prev,
        service: prefillRequest.service || prev.service,
        message: prefillRequest.note || prev.message,
      }));
      setErrors((prev) => ({
        ...prev,
        service: prefillRequest.service ? '' : prev.service,
        message: prefillRequest.note ? '' : prev.message,
      }));
    }

    if (prefillRequest.focusForm) {
      requestAnimationFrame(() => {
        const nameInput = document.getElementById('contact-name');
        if (nameInput) {
          autoFocusedNameRef.current = true;
          nameInput.focus({ preventScroll: true });
        }
      });
    }
  }, [prefillRequest]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'name') autoFocusedNameRef.current = false;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'name' && autoFocusedNameRef.current && !value.trim()) {
      autoFocusedNameRef.current = false;
      return;
    }
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const newErrors = {};
    const allTouched = {};

    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    setTouched(allTouched);
    setErrors(newErrors);
    setSubmitError('');

    const errorKeys = Object.keys(newErrors);
    if (errorKeys.length > 0) {
      const firstInvalidEl = document.getElementById(`contact-${errorKeys[0]}`);
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    const cleanedPayload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      projectType: formData.service,
      message: formData.message.trim(),
    };

    setIsSubmitting(true);

    try {
      const response = await fetch(EMAIL_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(cleanedPayload),
      });

      let result = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...result.fieldErrors }));
        }
        throw new Error(
          result.error ||
            'Unable to deliver your email right now. Please try again or contact us via WhatsApp.'
        );
      }

      setSubmittedData(cleanedPayload);
      setFormData(INITIAL_FORM);
      setErrors({});
      setTouched({});
    } catch (err) {
      setSubmitError(
        err instanceof TypeError
          ? 'Could not reach the email server. Please make sure the email server is running or reach us directly on WhatsApp.'
          : err.message || 'Email delivery failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmitError('');
    setSubmittedData(null);
  };

  const buildWhatsAppInquiryUrl = (data) => {
    const text = [
      `Hi CreativeHub Team,`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Project Type: ${data.service}`,
      `Project Details: ${data.message}`,
    ].join('\n');
    return `https://wa.me/91${CONTACT_INFO.phones[0].raw}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoFollowUpUrl = (data) => {
    const subject = `Follow-up: ${data.service} Enquiry — ${data.name}`;
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <section id="contact" className="section section--surface">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Contact Us</span>
          </div>
          <h2 className="section-title">Let&apos;s Build Something Great Together</h2>
          <p className="section-subtitle">
            Have a website, web application, or college project in mind? Reach out via
            the form below, email, phone, or start an instant WhatsApp chat.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left: Direct Contact Details */}
          <aside className="contact__info reveal">
            <div className="contact__info-header">
              <h3>Direct Contact Details</h3>
              <p>
                Speak directly with the CreativeHub development team. We respond promptly
                to project inquiries, academic consultations, and custom quotes.
              </p>
            </div>

            <div className="contact__channels">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="contact__channel-card"
              >
                <div className="contact__channel-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact__channel-label">Email Us</span>
                  <strong className="contact__channel-value">{CONTACT_INFO.email}</strong>
                </div>
              </a>

              <div className="contact__channel-card contact__channel-card--phones">
                <div className="contact__channel-icon">
                  <Phone size={20} />
                </div>
                <div className="contact__phone-list">
                  <span className="contact__channel-label">Call Us</span>
                  <div className="contact__phone-links">
                    {CONTACT_INFO.phones.map((phone) => (
                      <a key={phone.raw} href={phone.tel} className="contact__phone-link">
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="contact__whatsapp-box">
              <div className="contact__whatsapp-head">
                <MessageCircle size={22} />
                <div>
                  <h4>Quick Chat on WhatsApp</h4>
                  <p>Prefer messaging? Start a direct WhatsApp chat with our team.</p>
                </div>
              </div>
              <div className="contact__whatsapp-buttons">
                {CONTACT_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <MessageCircle size={17} />
                    <span>{phone.raw}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Right: Start a Project / Contact Form */}
          <div id="start-project-form" className="contact__form-card reveal reveal-delay-1">
            {submittedData ? (
              <div className="contact__success" role="status" aria-live="polite">
                <div className="contact__success-icon">
                  <CheckCircle2 size={36} />
                </div>
                <h3>Enquiry Sent Successfully!</h3>
                <p>
                  Thank you, <strong>{submittedData.name}</strong>. Your enquiry for{' '}
                  <strong>{submittedData.service}</strong> has been delivered to{' '}
                  <strong>{CONTACT_INFO.email}</strong>. Our team will get back to you
                  shortly.
                </p>

                <div className="contact__success-summary">
                  <div>
                    <span>Email</span>
                    <strong>{submittedData.email}</strong>
                  </div>
                  <div>
                    <span>Phone</span>
                    <strong>{submittedData.phone}</strong>
                  </div>
                </div>

                <div className="contact__success-actions">
                  <a
                    href={buildMailtoFollowUpUrl(submittedData)}
                    className="btn btn--primary"
                    title={`Your enquiry was delivered to ${CONTACT_INFO.email}. Click to open your email app.`}
                  >
                    <MailCheck size={18} />
                    <span>Email Sent Successfully</span>
                  </a>
                  <a
                    href={buildWhatsAppInquiryUrl(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <MessageCircle size={18} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  className="contact__reset-btn"
                  onClick={handleReset}
                >
                  Fill out another enquiry
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-header">
                  <h3>Start a Project</h3>
                  <p>All fields marked with * are required.</p>
                </div>

                {submitError && (
                  <div className="contact__submit-error" role="alert">
                    <AlertCircle size={18} />
                    <div>
                      <strong>Email Delivery Failed</strong>
                      <p>{submitError}</p>
                    </div>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={errors.name ? 'has-error' : ''}
                    />
                    {errors.name && (
                      <span id="error-name" className="form-error" role="alert">
                        <AlertCircle size={14} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={errors.email ? 'has-error' : ''}
                    />
                    {errors.email && (
                      <span id="error-email" className="form-error" role="alert">
                        <AlertCircle size={14} />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone / WhatsApp Number *</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. 9043157797"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={errors.phone ? 'has-error' : ''}
                    />
                    {errors.phone && (
                      <span id="error-phone" className="form-error" role="alert">
                        <AlertCircle size={14} />
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-service">Project Type *</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={errors.service ? 'has-error' : ''}
                    >
                      <option value="">Select a project type...</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span id="error-service" className="form-error" role="alert">
                        <AlertCircle size={14} />
                        {errors.service}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <div className="form-label-row">
                    <label htmlFor="contact-message">Project Details *</label>
                    <span className="form-char-count">
                      {formData.message.trim().length} characters
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Describe your idea, features needed, timeline, or academic guidelines..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={errors.message ? 'has-error' : ''}
                  />
                  {errors.message && (
                    <span id="error-message" className="form-error" role="alert">
                      <AlertCircle size={14} />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary contact__submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="contact__spinner" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      <span>Submit Project Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
