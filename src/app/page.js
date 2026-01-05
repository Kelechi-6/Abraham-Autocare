"use client";
import Script from 'next/script';

export default function Home() {
  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h1>Abraham AutoCare</h1>
          </div>
          <button className="menu-toggle" id="menuToggle">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className="nav-links" id="navLinks">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Your Trusted Home Service Mechanic</h2>
          <p>Professional automotive care delivered to your doorstep with expertise and reliability</p>
          <button className="cta-button primary">Active 24 / 7</button>
        </div>
        <div className="hero-image">
          <img src="/work.jpg" alt="Professional mechanic at work" />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-us">
        <div className="container">
          <h2>Why Choose Abraham AutoCare?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🔧</div>
              <h3>Certified Professionals</h3>
              <p>Highly trained and certified mechanics with years of industry experience</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🏠</div>
              <h3>Home Service Convenience</h3>
              <p>We come to you - no need to drive to a shop or waste time waiting</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">✓</div>
              <h3>Quality Guarantee</h3>
              <p>All work backed by our satisfaction guarantee and warranty</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Transparent Pricing</h3>
              <p>No hidden fees - upfront quotes and honest estimates for all services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Oil Change & Maintenance</h3>
              <p>Regular oil changes, filter replacements, and fluid top-ups to keep your vehicle running smoothly and extend engine life.</p>
              <ul className="service-list">
                <li>Synthetic &amp; conventional oil changes</li>
                <li>Filter replacements</li>
                <li>Fluid level checks</li>
                <li>Belt inspection</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Brake Service & Repairs</h3>
              <p>Complete brake system inspection and repair to ensure your safety on the road.</p>
              <ul className="service-list">
                <li>Brake pad replacement</li>
                <li>Rotor resurfacing</li>
                <li>Brake fluid flush</li>
                <li>Brake inspection &amp; diagnostics</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Battery & Electrical</h3>
              <p>Battery testing, replacement, and electrical system diagnostics for starting and charging issues.</p>
              <ul className="service-list">
                <li>Battery testing &amp; replacement</li>
                <li>Alternator repair</li>
                <li>Starter motor service</li>
                <li>Electrical diagnostics</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Tire Services</h3>
              <p>Professional tire inspection, rotation, balancing, and replacement services.</p>
              <ul className="service-list">
                <li>Tire rotation &amp; balancing</li>
                <li>Tire replacement</li>
                <li>Puncture repair</li>
                <li>Wheel alignment</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Transmission & Engine</h3>
              <p>Complex repairs and diagnostics for transmission, engine, and drivetrain issues.</p>
              <ul className="service-list">
                <li>Transmission fluid flush</li>
                <li>Engine diagnostics</li>
                <li>Coolant system service</li>
                <li>Performance tuning</li>
              </ul>
            </div>
            <div className="service-card">
              <h3>Air Conditioning & Heating</h3>
              <p>AC and heating system maintenance, repair, and refrigerant charging.</p>
              <ul className="service-list">
                <li>AC recharge &amp; evacuation</li>
                <li>Heating system repair</li>
                <li>Compressor service</li>
                <li>System diagnostics</li>
              </ul>
            </div>
          </div>
          <div className="services-cta">
            <p>Don't see your service listed? We handle a wide variety of automotive repairs and maintenance.</p>
            <a href="#quote-section" className="cta-button primary">Schedule Service Today</a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"Abraham AutoCare came to my home and fixed my brake system in under 2 hours. The service was professional, the price was fair, and they even cleaned up after themselves. Highly recommended!"</p>
              <p className="testimonial-author">- Sarah Mitchell</p>
            </div>
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"I've used Abraham AutoCare for over a year now. Their technicians are knowledgeable, friendly, and always explain what needs to be done. I trust them completely with my vehicle."</p>
              <p className="testimonial-author">- James Rodriguez</p>
            </div>
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"The convenience of having a mechanic come to my home is incredible. No more taking time off work to sit in a shop. They're reliable and the quality of work is excellent."</p>
              <p className="testimonial-author">- Emily Johnson</p>
            </div>
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"Best decision I made was switching to Abraham AutoCare. They've saved me hundreds of dollars compared to dealership prices, and the service is just as good if not better."</p>
              <p className="testimonial-author">- Michael Chen</p>
            </div>
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"Abraham's team diagnosed my AC issue on the first visit and had it fixed within days. Their transparency with pricing and honest recommendations set them apart from other shops."</p>
              <p className="testimonial-author">- Linda Thompson</p>
            </div>
            <div className="testimonial-card">
              <div className="star-rating">★★★★★</div>
              <p>"I was skeptical about home service mechanics, but Abraham AutoCare proved me wrong. Professional, punctual, and they stand behind their work with a warranty. Worth every penny!"</p>
              <p className="testimonial-author">- David Williams</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Call or Book Online</h3>
              <p>Contact us via phone or our online booking system at your convenience</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Schedule an Appointment</h3>
              <p>Choose a time that works best for you - flexible scheduling around your schedule</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get a Free Inspection</h3>
              <p>Our technician arrives and performs a thorough inspection of your vehicle</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Receive a Quote</h3>
              <p>Get a detailed, upfront quote with no obligations - we're transparent about pricing</p>
            </div>
            <div className="step">
              <div className="step-number">5</div>
              <h3>Service & Repair</h3>
              <p>Upon approval, we perform the work with professional expertise and quality materials</p>
            </div>
            <div className="step">
              <div className="step-number">6</div>
              <h3>Warranty & Follow-up</h3>
              <p>All work backed by warranty and we'll follow up to ensure your satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & CTA Section */}
      <section id="contact" className="contact-cta">
        <div className="container">
          <h2>Ready to Experience Better Service?</h2>
          <p>Contact Abraham AutoCare today and get a free quote on any automotive repair or maintenance</p>
          
          <div className="contact-grid">
            <div className="contact-method">
              <h3>📞 Call Us</h3>
              <p><a href="tel:+2348063042306">+234 806 304 2306</a></p>
              <p><a href="tel:+2347077182443">+234 707 718 2443</a></p>
              <p><a href="tel:+2349118463791">+234 911 846 3791</a></p>

              <p className="hours">Mon-Fri: 7am - 6pm | Sat: 8am - 4pm</p>
            </div>
            <div className="contact-method">
              <h3>📧 Email</h3>
              <p><a href="mailto:abrahamizuma55@gmail.com">abrahamizuma55@gmail.com</a></p>
              <p className="hours">We respond within 2 hours</p>
            </div>
            <div className="contact-method">
              <h3>📍 Service Area</h3>
              <p>Serving the entire metro area and surrounding communities</p>
              <p className="hours">Mobile service to your location</p>
            </div>
            <div className="contact-method">
              <h3>🏢 Workplace</h3>
              <p>1018 Melford Okilo Road, Yenagoa, Bayelsa State</p>
            </div>
          </div>

          <div className="contact-form-section" id="quote-section">
            <h3>Get a Free Quote</h3>
            <form className="contact-form" id="contactForm">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Your Phone Number" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Describe your issue or service needed" rows={5} required></textarea>
              </div>
              <button type="submit" className="cta-button primary">Send Request</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Abraham AutoCare</h4>
            <p>Your trusted home service mechanic for all automotive repair and maintenance needs.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Oil Change &amp; Maintenance</a></li>
              <li><a href="#services">Brake Service</a></li>
              <li><a href="#services">Battery &amp; Electrical</a></li>
              <li><a href="#services">Tire Services</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Phone: <a href="tel:+234 0806 304 2306">+234 0806 304 2306</a></p>
            <p>Email: <a href="mailto:info@abrahamautocare.com">info@abrahamautocare.com</a></p>
            <p>Available 7 days a week</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Abraham AutoCare. All rights reserved. | <a href="#privacy">Privacy Policy</a> | <a href="#terms">Terms of Service</a></p>
        </div>
      </footer>

      {/* Load client script */}
      <Script src="/script.js" strategy="afterInteractive" />
    </>
  );
}
