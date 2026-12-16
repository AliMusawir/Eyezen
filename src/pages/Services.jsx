import { Link } from 'react-router-dom';
import customerSupportImage from '../../images/customer support.jpeg';
import technicalSupportImage from '../../images/ts.jpeg';
import backOfficeImage from '../../images/back-office.jpeg';
import './Pages.css';

function Services() {
  return (
    <div className="services-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-description">Comprehensive BPO solutions tailored to your business needs</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-image">
              <img src={customerSupportImage} alt="Customer Support" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Customer Support Services</h2>
              <p>
                Deliver exceptional customer experiences with our 24/7 multilingual support services. Our trained professionals
                handle inquiries, resolve issues, and build lasting customer relationships across all channels.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Omnichannel Support</h4>
                    <p>Phone, email, chat, and social media support seamlessly integrated</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Multilingual Agents</h4>
                    <p>Support in 20+ languages to serve your global customer base</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>24/7 Availability</h4>
                    <p>Round-the-clock support ensuring customers always get help when needed</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Get Started</Link>
            </div>
          </div>

          <div className="detail-grid reverse">
            <div className="detail-image">
              <img src={technicalSupportImage} alt="Technical Support" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Technical Support Services</h2>
              <p>
                Expert technical assistance from Level 1 to Level 3 support. Our certified technicians provide prompt
                troubleshooting, resolution, and guidance for all technical issues.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Multi-tier Support</h4>
                    <p>Level 1-3 technical support with escalation protocols</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Remote Assistance</h4>
                    <p>Secure remote desktop support for fast issue resolution</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Ticket Management</h4>
                    <p>Comprehensive ticket tracking and resolution monitoring</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Learn More</Link>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-image">
              <img src={backOfficeImage} alt="Back Office Support" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Back Office Support</h2>
              <p>
                Streamline your operations with our comprehensive back-office services including data entry, processing,
                finance, accounting, and administrative support.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Data Processing</h4>
                    <p>Accurate data entry, validation, and management services</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Finance & Accounting</h4>
                    <p>Bookkeeping, accounts payable/receivable, and financial reporting</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Document Management</h4>
                    <p>Digitization, organization, and secure storage of documents</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta section-padding">
        <div className="container cta-content">
          <h2 className="cta-title">Ready to Optimize Your Operations?</h2>
          <p className="cta-description">
            Let's discuss how our services can transform your business processes.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white btn-large">Start Your Journey</Link>
            <Link to="/industries" className="btn btn-outline-white btn-large">View Industries</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
