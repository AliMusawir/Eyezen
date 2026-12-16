import { Link } from 'react-router-dom';
import teamImage from '../../images/team-1.jpeg';
import './Pages.css';

function About() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">About EyeZen</h1>
          <p className="page-description">Your trusted partner in business process outsourcing excellence</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <div className="section-subtitle">Who We Are</div>
              <h2 className="section-title">Leading the BPO Industry Since 2014</h2>
              <p>
                EyeZen is a premier business process outsourcing provider dedicated to helping businesses streamline operations,
                reduce costs, and enhance customer satisfaction. With over a decade of experience, we've evolved into a trusted
                partner for companies across various industries.
              </p>
              <p>
                Our team of skilled professionals leverages cutting-edge technology and best practices to deliver exceptional
                results. We understand that every business is unique, which is why we offer customized solutions tailored to
                your specific needs and goals.
              </p>
              <p>
                From customer support to technical assistance and back-office operations, we provide comprehensive BPO services
                that allow you to focus on your core business while we handle the rest.
              </p>
            </div>
            <div className="about-image">
              <img src={teamImage} alt="Our Team" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center">
            <div className="section-subtitle">Our Foundation</div>
            <h2 className="section-title">Mission & Vision</h2>
          </div>

          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon"></div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses worldwide by providing exceptional BPO services that drive efficiency, innovation,
                and growth. We are committed to delivering measurable results through our expertise, technology, and
                unwavering dedication to client success.
              </p>
            </div>

            <div className="mv-card">
              <div className="mv-icon"></div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted and innovative BPO partner globally, recognized for our commitment to excellence,
                sustainable practices, and transformative impact on businesses and communities worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <div className="section-subtitle">Our Values</div>
            <h2 className="section-title">What Drives Us</h2>
            <p className="section-description">
              Our core values shape everything we do and guide our interactions with clients, partners, and team members.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every interaction, process, and deliverable.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Integrity</h3>
              <p>We conduct business with honesty, transparency, and ethical practices.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Innovation</h3>
              <p>We continuously seek new ways to improve and deliver value to our clients.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"></div>
              <h3>Collaboration</h3>
              <p>We believe in the power of teamwork and partnerships to achieve success.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding stats-section bg-primary">
        <div className="container">
          <div className="text-center">
            <div className="section-subtitle" style={{color: 'rgba(255,255,255,0.9)'}}>By the Numbers</div>
            <h2 className="section-title" style={{color: 'white'}}>Our Impact</h2>
          </div>

          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">10+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>

            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">2000+</span>
              <span className="stat-label">Team Members</span>
            </div>

            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">500+</span>
              <span className="stat-label">Global Clients</span>
            </div>

            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">50M+</span>
              <span className="stat-label">Calls Handled</span>
            </div>

            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">25+</span>
              <span className="stat-label">Countries Served</span>
            </div>

            <div className="stat-box">
              <div className="stat-icon"></div>
              <span className="stat-number">98%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <div className="section-subtitle">Meet Our Team</div>
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-description">
              Our experienced leadership team brings together decades of industry expertise.
            </p>
          </div>

          <div className="team-grid">
            <div className="team-card">
              <div className="team-image">
                <img src={`${import.meta.env.BASE_URL}images/team-1.jpg`} alt="John Smith" />
              </div>
              <h3 className="team-name">John Smith</h3>
              <p className="team-role">CEO & Founder</p>
              <div className="team-social">
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            <div className="team-card">
              <div className="team-image">
                <img src={`${import.meta.env.BASE_URL}images/team-2.jpg`} alt="Sarah Johnson" />
              </div>
              <h3 className="team-name">Sarah Johnson</h3>
              <p className="team-role">COO</p>
              <div className="team-social">
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            <div className="team-card">
              <div className="team-image">
                <img src={`${import.meta.env.BASE_URL}images/team-3.jpg`} alt="Michael Chen" />
              </div>
              <h3 className="team-name">Michael Chen</h3>
              <p className="team-role">CTO</p>
              <div className="team-social">
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </div>
            </div>

            <div className="team-card">
              <div className="team-image">
                <img src={`${import.meta.env.BASE_URL}images/team-4.jpg`} alt="Emily Brown" />
              </div>
              <h3 className="team-name">Emily Brown</h3>
              <p className="team-role">VP of Operations</p>
              <div className="team-social">
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta section-padding">
        <div className="container cta-content">
          <h2 className="cta-title">Join Our Journey</h2>
          <p className="cta-description">
            Partner with us to transform your business operations and achieve remarkable results.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white btn-large">Get in Touch</Link>
            <Link to="/services" className="btn btn-outline-white btn-large">Our Services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
