import { ArrowLeft } from 'lucide-react'
import './PolicyPages.css'

export default function PrivacyPolicy({ onBack }) {
  return (
    <div className="policy-container container">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="policy-content">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last updated: April 10, 2026</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            At RideShare, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, 
            disclose, and safeguard your information when you use our website and services.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <h3>Personal Information</h3>
          <ul>
            <li>Name and email address</li>
            <li>Phone number</li>
            <li>Home and office addresses</li>
            <li>Payment information</li>
            <li>Driver's license and vehicle information</li>
            <li>Profile photo and preferences</li>
          </ul>

          <h3>Usage Data</h3>
          <ul>
            <li>Browsing history on our platform</li>
            <li>Trip history and preferences</li>
            <li>Device information and IP address</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the collected information to:</p>
          <ul>
            <li>Provide and improve our carpooling services</li>
            <li>Process bookings and payments</li>
            <li>Communicate with you about your trips</li>
            <li>Ensure safety and security on our platform</li>
            <li>Personalize your experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2>4. Information Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may share information with:
          </p>
          <ul>
            <li>Other users for trip coordination (limited information)</li>
            <li>Payment processors for transaction processing</li>
            <li>Law enforcement when required by law</li>
            <li>Service providers who assist us in operating our platform</li>
          </ul>
        </section>

        <section>
          <h2>5. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data, including encryption, secure servers, 
            and regular security audits. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>Port your data to another service</li>
          </ul>
        </section>

        <section>
          <h2>7. Cookies</h2>
          <p>
            We use cookies to enhance your experience. You can control cookie preferences in your browser settings. 
            For more information, see our Cookie Policy.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            If you have privacy concerns or questions, please contact us at:
          </p>
          <p>
            <strong>Email:</strong> privacy@rideshare.com<br />
            <strong>Phone:</strong> +1 (234) 567-890<br />
            <strong>Address:</strong> 123 Main St, New York, NY 10001
          </p>
        </section>
      </div>
    </div>
  )
}
