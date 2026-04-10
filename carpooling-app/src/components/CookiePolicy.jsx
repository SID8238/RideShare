import { ArrowLeft } from 'lucide-react'
import './PolicyPages.css'

export default function CookiePolicy({ onBack }) {
  return (
    <div className="policy-container container">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="policy-content">
        <h1>Cookie Policy</h1>
        <p className="last-updated">Last updated: April 10, 2026</p>

        <section>
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files that are stored on your device when you visit our website. They help us remember 
            your preferences and improve your experience on RideShare.
          </p>
        </section>

        <section>
          <h2>2. Types of Cookies We Use</h2>
          <h3>Essential Cookies</h3>
          <p>These cookies are necessary for the website to function properly. They include:</p>
          <ul>
            <li>Authentication tokens for login sessions</li>
            <li>CSRF prevention tokens</li>
            <li>Language preferences</li>
          </ul>

          <h3>Performance Cookies</h3>
          <p>These help us understand how visitors use our site:</p>
          <ul>
            <li>Google Analytics</li>
            <li>Error tracking and reporting</li>
            <li>Performance monitoring</li>
          </ul>

          <h3>Functional Cookies</h3>
          <p>These remember choices you've made:</p>
          <ul>
            <li>User preferences</li>
            <li>Search history</li>
            <li>Bookmarked rides</li>
          </ul>

          <h3>Marketing Cookies</h3>
          <p>These track your behavior to show relevant advertisements:</p>
          <ul>
            <li>Social media tracking</li>
            <li>Ad retargeting</li>
            <li>Conversion tracking</li>
          </ul>
        </section>

        <section>
          <h2>3. Third-Party Cookies</h2>
          <p>
            We may allow third-party service providers to place cookies on your device for analytics, advertising, 
            and social media integration. You can control these in your browser settings.
          </p>
        </section>

        <section>
          <h2>4. How to Control Cookies</h2>
          <p>You can control cookies through:</p>
          <ul>
            <li>Your browser settings (Chrome, Firefox, Safari, Edge)</li>
            <li>Browser extensions and privacy tools</li>
            <li>Your device settings</li>
            <li>Our cookie preference center</li>
          </ul>
        </section>

        <section>
          <h2>5. Cookie Retention Period</h2>
          <p>
            Session cookies are deleted when you close your browser. Persistent cookies are retained for 1-2 years, 
            depending on the type. You can clear cookies manually at any time.
          </p>
        </section>

        <section>
          <h2>6. Privacy Impact</h2>
          <p>
            While cookies can store some personal information, we use industry-standard encryption and security measures. 
            Disabling cookies may limit your experience on RideShare. See our Privacy Policy for more details.
          </p>
        </section>

        <section>
          <h2>7. Questions About Cookies</h2>
          <p>
            <strong>Email:</strong> cookies@rideshare.com<br />
            <strong>Phone:</strong> +1 (234) 567-890
          </p>
        </section>
      </div>
    </div>
  )
}
