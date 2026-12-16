import { Link } from 'react-router-dom';
import frontpageImage from '../../images/frontpage.jpeg';
import customerSupportImage from '../../images/customer support.jpeg';
import technicalSupportImage from '../../images/ts.jpeg';
import backOfficeImage from '../../images/back-office.jpeg';
import './Home.css';

function Home() {
  return (
    <div className="home">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Elevate Your Business with{' '}
              <span className="gradient-text">Expert BPO Solutions</span>
            </h1>
            <p className="hero-description">
              Transform your operations with our world-class business process outsourcing
              services. We deliver excellence, efficiency, and innovation to help your
              business thrive in a competitive landscape.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-white btn-large">Get Started</Link>
              <Link to="/services" className="btn btn-outline-white btn-large">Our Services</Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50M+</div>
                <div className="stat-label">Calls Handled</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src={frontpageImage} alt="BPO Services" />
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section-padding services-section">
        <div className="container">
          <div className="text-center section-header">
            <div className="section-subtitle">Our Services</div>
            <h2 className="section-title">Comprehensive BPO Solutions</h2>
            <p className="section-description">
              We offer a full spectrum of business process outsourcing services designed
              to streamline your operations and accelerate growth.
            </p>
          </div>

          <div className="services-grid">

            {/* Customer Support */}
            <div className="service-row">
              <div className="service-row-image">
                <img src={customerSupportImage} alt="Customer Support" />
                <div className="service-row-badge">24 / 7</div>
              </div>
              <div className="service-row-body">
                <span className="service-tag">Customer Support</span>
                <h3 className="service-row-title">Build Relationships That Last</h3>
                <p className="service-row-desc">
                  24/7 multilingual customer support services that enhance satisfaction,
                  reduce churn, and create loyal brand advocates across every channel.
                </p>
                <ul className="service-row-features">
                  <li><i className="fas fa-check"></i> Omnichannel Support</li>
                  <li><i className="fas fa-check"></i> Multilingual Agents</li>
                  <li><i className="fas fa-check"></i> 24/7 Availability</li>
                  <li><i className="fas fa-check"></i> Quality Assurance</li>
                </ul>
                <Link to="/services" className="btn btn-primary service-btn">
                  Explore Service <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Technical Support */}
            <div className="service-row service-row-reverse">
              <div className="service-row-image">
                <img src={technicalSupportImage} alt="Technical Support" />
                <div className="service-row-badge">L1 – L3</div>
              </div>
              <div className="service-row-body">
                <span className="service-tag">Technical Support</span>
                <h3 className="service-row-title">Keep Systems Running Flawlessly</h3>
                <p className="service-row-desc">
                  Expert technical assistance and troubleshooting across all tiers,
                  ensuring minimal downtime and a seamless user experience.
                </p>
                <ul className="service-row-features">
                  <li><i className="fas fa-check"></i> Level 1-3 Support</li>
                  <li><i className="fas fa-check"></i> Remote Assistance</li>
                  <li><i className="fas fa-check"></i> Ticket Management</li>
                  <li><i className="fas fa-check"></i> Knowledge Base</li>
                </ul>
                <Link to="/services" className="btn btn-primary service-btn">
                  Explore Service <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Back Office */}
            <div className="service-row">
              <div className="service-row-image">
                <img src={backOfficeImage} alt="Back Office" />
                <div className="service-row-badge">End-to-End</div>
              </div>
              <div className="service-row-body">
                <span className="service-tag">Back Office Support</span>
                <h3 className="service-row-title">Streamline Every Operation</h3>
                <p className="service-row-desc">
                  Efficient back-office operations including data entry, document
                  processing, finance, and HR — so your team can focus on growth.
                </p>
                <ul className="service-row-features">
                  <li><i className="fas fa-check"></i> Data Processing</li>
                  <li><i className="fas fa-check"></i> Document Management</li>
                  <li><i className="fas fa-check"></i> Finance &amp; Accounting</li>
                  <li><i className="fas fa-check"></i> HR Administration</li>
                </ul>
                <Link to="/services" className="btn btn-primary service-btn">
                  Explore Service <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-padding bg-light-section features-section">
        <div className="container">
          <div className="text-center section-header">
            <div className="section-subtitle">Why Choose Us</div>
            <h2 className="section-title">What Sets Us Apart</h2>
            <p className="section-description">
              Our commitment to excellence and innovation makes us the preferred partner
              for businesses worldwide.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-industry"></i>
              </div>
              <h3 className="feature-title">Industry Expertise</h3>
              <p className="feature-description">
                Deep knowledge across healthcare, finance, retail, and technology
                so we speak your language from day one.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="feature-title">Data Security</h3>
              <p className="feature-description">
                Enterprise-grade security and compliance with GDPR, HIPAA, and
                international data protection standards.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-expand-arrows-alt"></i>
              </div>
              <h3 className="feature-title">Scalable Solutions</h3>
              <p className="feature-description">
                Flexible services that grow with your business — from early-stage
                startups to global enterprises.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3 className="feature-title">Cost Efficient</h3>
              <p className="feature-description">
                Reduce operational costs by up to 60% while maintaining premium
                quality and measurable SLAs.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-globe"></i>
              </div>
              <h3 className="feature-title">Global Reach</h3>
              <p className="feature-description">
                Multilingual support across time zones with strategically located
                delivery centres around the world.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrap">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3 className="feature-title">Advanced Analytics</h3>
              <p className="feature-description">
                Real-time dashboards and insights that help you make confident,
                data-driven business decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section-padding process-section">
        <div className="container">
          <div className="text-center section-header">
            <div className="section-subtitle">Our Process</div>
            <h2 className="section-title">How We Work</h2>
            <p className="section-description">
              A streamlined, proven approach to deliver exceptional results every time.
            </p>
          </div>

          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3 className="step-title">Consultation</h3>
              <p className="step-description">
                We understand your business needs, challenges, and goals through
                in-depth discovery sessions.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3 className="step-title">Strategy</h3>
              <p className="step-description">
                We craft a customised BPO roadmap aligned with your objectives,
                timelines, and budget.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3 className="step-title">Implementation</h3>
              <p className="step-description">
                Our expert team and technology stack are deployed to execute your
                strategy with precision.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3 className="step-title">Optimisation</h3>
              <p className="step-description">
                We continuously monitor, analyse, and refine processes to maximise
                efficiency and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta section-padding">
        <div className="container cta-content">
          <h2 className="cta-title">Ready to Transform Your Business?</h2>
          <p className="cta-description">
            Let's discuss how our BPO solutions can help you achieve your goals.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white btn-large">Get Started Today</Link>
            <Link to="/about" className="btn btn-outline-white btn-large">Learn More</Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
