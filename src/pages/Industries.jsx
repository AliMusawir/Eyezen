import { Link } from 'react-router-dom';
import healthcareImage from '../../images/hp.jpeg';
import ecommerceImage from '../../images/industry-ecommerce.jpeg';
import financeImage from '../../images/industry-finance.jpeg';
import technologyImage from '../../images/industry-technology.jpeg';
import './Pages.css';

function Industries() {
  return (
    <div className="industries-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Industries We Serve</h1>
          <p className="page-description">Specialized BPO solutions across diverse sectors</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-image">
              <img src={healthcareImage} alt="Healthcare" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Healthcare</h2>
              <p>
                HIPAA-compliant BPO services for healthcare providers, insurers, and medical device companies. We handle
                patient support, medical billing, claims processing, and administrative tasks with the highest standards
                of security and compliance.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Patient Support Services</h4>
                    <p>Appointment scheduling, patient inquiries, and follow-up care coordination</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Medical Billing</h4>
                    <p>Accurate coding, claims submission, and revenue cycle management</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Learn More</Link>
            </div>
          </div>

          <div className="detail-grid reverse">
            <div className="detail-image">
              <img src={ecommerceImage} alt="E-commerce & Retail" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>E-commerce & Retail</h2>
              <p>
                Enhance customer satisfaction and streamline operations with our retail-focused BPO services. From order
                processing to customer support and inventory management, we help you deliver exceptional shopping experiences.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Order Management</h4>
                    <p>Processing, tracking, and fulfillment support</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Customer Service</h4>
                    <p>Pre-sales inquiries, post-purchase support, and returns management</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Get Started</Link>
            </div>
          </div>

          <div className="detail-grid">
            <div className="detail-image">
              <img src={financeImage} alt="Finance & Banking" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Finance & Banking</h2>
              <p>
                Secure, compliant BPO services for financial institutions. Our expertise includes customer onboarding,
                transaction processing, fraud prevention, and regulatory compliance support.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>KYC & Compliance</h4>
                    <p>Customer verification and regulatory compliance processing</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Financial Processing</h4>
                    <p>Transaction processing, reconciliation, and reporting</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            </div>
          </div>

          <div className="detail-grid reverse">
            <div className="detail-image">
              <img src={technologyImage} alt="Technology & SaaS" />
            </div>
            <div className="detail-content">
              <div className="detail-icon"></div>
              <h2>Technology & SaaS</h2>
              <p>
                Specialized support for tech companies and SaaS providers. We provide technical support, user onboarding,
                subscription management, and customer success services that scale with your growth.
              </p>
              
              <div className="features-detailed">
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>User Onboarding</h4>
                    <p>Implementation support and training for new customers</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-item-icon"></div>
                  <div>
                    <h4>Technical Support</h4>
                    <p>Multi-tier support from basic troubleshooting to advanced technical issues</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">Explore Solutions</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center">
            <div className="section-subtitle">More Industries</div>
            <h2 className="section-title">We Also Serve</h2>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Travel & Hospitality</h3>
              <p>Booking support, customer service, and reservations management</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Telecommunications</h3>
              <p>Technical support, billing inquiries, and network troubleshooting</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Education</h3>
              <p>Student support, admissions processing, and administrative services</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Utilities</h3>
              <p>Customer service, billing support, and outage management</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta section-padding">
        <div className="container cta-content">
          <h2 className="cta-title">Your Industry, Our Expertise</h2>
          <p className="cta-description">
            Don't see your industry listed? We work across many sectors. Let's discuss your specific needs.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white btn-large">Contact Us</Link>
            <Link to="/services" className="btn btn-outline-white btn-large">View Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Industries;
