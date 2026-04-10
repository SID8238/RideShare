import { Facebook, Twitter, Instagram, Mail, MapPin, Phone, Linkedin, Youtube, Users } from 'lucide-react'
import './Footer.css'

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content container">
        <div className="footer-grid">
          {/* About */}
          <div className="footer-section">
            <h3>About RideShare</h3>
            <p>
              RideShare is a trusted carpooling platform connecting drivers and passengers for affordable, eco-friendly commuting.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Follow us on Facebook"><Facebook size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Follow us on Twitter"><Twitter size={20} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Follow us on Instagram"><Instagram size={20} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="Connect on LinkedIn"><Linkedin size={20} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" title="Subscribe on YouTube"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a onClick={() => onNavigate('search')}>Find a Ride</a></li>
              <li><a onClick={() => onNavigate('offer')}>Offer a Ride</a></li>
              <li><a onClick={() => onNavigate('faq')}>FAQ</a></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#safety">Safety Center</a></li>
              <li><a href="#trust">Trust & Safety</a></li>
              <li><a href="#feedback">Feedback</a></li>
            </ul>
          </div>

          {/* Community & Contact */}
          <div className="footer-section">
            <h3>Connect & Support</h3>
            <div className="contact-info">
              <div className="contact-item">
                <Users size={18} />
                <a href="#community">Join Community</a>
              </div>
              <div className="contact-item">
                <Phone size={18} />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <a href="mailto:support@rideshare.com">support@rideshare.com</a>
              </div>
              <div className="contact-item">
                <MapPin size={18} />
                <span>123 Main St, New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-left">
            <p>&copy; {currentYear} RideShare. All rights reserved.</p>
          </div>
          <div className="footer-right">
            <a onClick={() => onNavigate('privacy')}>Privacy Policy</a>
            <span className="divider">•</span>
            <a onClick={() => onNavigate('terms')}>Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div>
              <h3>Stay Updated</h3>
              <p>Subscribe to get the latest news and offers</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  )
}
