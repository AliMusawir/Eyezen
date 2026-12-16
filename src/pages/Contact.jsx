import { useState } from 'react';
import './Pages.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-description">Get in touch with our team to discuss your BPO needs</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form">
              <h2>Send Us a Message</h2>
              <p style={{ marginBottom: '2rem', color: 'var(--text-medium)' }}>
                Fill out the form below and our team will respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Interested In *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="customer-support">Customer Support</option>
                    <option value="technical-support">Technical Support</option>
                    <option value="back-office">Back Office Support</option>
                    <option value="data-management">Data Management</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-large">
                  Send Message
                </button>
              </form>
            </div>

            <div className="contact-info-wrapper">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-card-content">
                  <h3>Visit Us</h3>
                  <p>
                    123 Business Ave, Suite 100<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-card-content">
                  <h3>Call Us</h3>
                  <p>
                    Phone: +1 (555) 123-4567<br />
                    Toll Free: 1-800-EYEZEN<br />
                    Mon-Fri: 9:00 AM - 6:00 PM EST
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-card-content">
                  <h3>Email Us</h3>
                  <p>
                    General: info@eyezen.com<br />
                    Sales: sales@eyezen.com<br />
                    Support: support@eyezen.com
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="contact-card-content">
                  <h3>Business Hours</h3>
                  <p>
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
