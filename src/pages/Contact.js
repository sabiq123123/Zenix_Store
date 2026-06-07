import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import Footer from '../components/Footer';
import './Contact.css';

export default function Contact({ setActivePage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, submitting, success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitStatus('submitting');
    
    // Simulate API delay
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      // Clear success banner after 6 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 6000);
    }, 1500);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Header Banner */}
      <section className="contact-header">
        <div className="container">
          <h2>Contact Us</h2>
          <p>Get in touch with our team. We are always happy to help.</p>
        </div>
      </section>

      {/* Grid split */}
      <section className="contact-section">
        <div className="container contact-grid">
          {/* Info Side */}
          <div className="contact-info-col">
            <h3>Get In Touch</h3>
            <p className="contact-info-desc">
              Have questions about products, shipping, bulk orders, or returns? Drop us a note or call our support lines.
            </p>

            <div className="contact-details-deck">
              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div className="contact-card-text">
                  <h4>Headquarters</h4>
                  <p>D.H.A Phase II Extension, Phase 2 Commercial Area<br />Defence Housing Authority, Karachi, 75500, Pakistan</p>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div className="contact-card-text">
                  <h4>Phone Number</h4>
                  <p>03404873004 (Support Hotline)<br />WhatsApp: 03404873004</p>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div className="contact-card-text">
                  <h4>Email Addresses</h4>
                  <p>support@zenixstore.com (Customer Care)<br />sales@zenixstore.com (Business Inquiries)</p>
                </div>
              </div>

              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <Clock size={20} />
                </div>
                <div className="contact-card-text">
                  <h4>Support Timings</h4>
                  <p>Monday - Friday: 8:00 AM - 8:00 PM EST<br />Saturday: 9:00 AM - 5:00 PM EST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-card">
            {submitStatus === 'success' ? (
              <div className="contact-success-banner">
                <CheckCircle2 size={24} />
                <div className="contact-success-text">
                  <h4>Message Sent Successfully!</h4>
                  <p>Thank you for writing to us. One of our support representatives will contact you via email within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="name-input">Full Name *</label>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      className="form-control"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={submitStatus === 'submitting'}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email-input">Email Address *</label>
                    <input
                      type="email"
                      id="email-input"
                      name="email"
                      className="form-control"
                      placeholder="johndoe@example.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={submitStatus === 'submitting'}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject-input">Subject</label>
                  <input
                    type="text"
                    id="subject-input"
                    name="subject"
                    className="form-control"
                    placeholder="Inquiry about Product Spec"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={submitStatus === 'submitting'}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message-input">Message Details *</label>
                  <textarea
                    id="message-input"
                    name="message"
                    className="form-control"
                    placeholder="Write details about your query here..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                    disabled={submitStatus === 'submitting'}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-submit-btn"
                  disabled={submitStatus === 'submitting'}
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1.5s linear infinite' }} />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
