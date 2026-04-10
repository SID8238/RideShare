import { Users, TrendingUp, Zap, Lock } from 'lucide-react'
import './PolicyPages.css'

export default function TrustSafety() {
  return (
    <div className="policy-container container">
      <h1>Trust & Safety</h1>
      <p className="subtitle">Building a trusted community through transparency and accountability.</p>

      <section>
        <h2>Our Trust Principles</h2>
        <p>
          Trust is the foundation of RideShare. We are committed to creating a safe, respectful, and accountable 
          community where users can feel confident in their interactions.
        </p>
      </section>

      <section>
        <h2>Community Standards</h2>
        <div className="standards-grid">
          <div className="standard-card">
            <Users size={32} className="standard-icon" />
            <h3>Respect & Inclusivity</h3>
            <p>We do not tolerate discrimination, harassment, or disrespect toward other users based on any protected characteristic.</p>
          </div>
          <div className="standard-card">
            <Lock size={32} className="standard-icon" />
            <h3>Privacy Protection</h3>
            <p>Personal information is protected and never shared without consent. We comply with all data protection regulations.</p>
          </div>
          <div className="standard-card">
            <TrendingUp size={32} className="standard-icon" />
            <h3>Transparent Practices</h3>
            <p>We are transparent about our policies, algorithms, and how user data is used. No hidden practices.</p>
          </div>
          <div className="standard-card">
            <Zap size={32} className="standard-icon" />
            <h3>Fast Actions</h3>
            <p>We respond quickly to violations and take appropriate action to protect community members.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Prohibited Behaviors</h2>
        <p>The following behaviors are strictly prohibited on RideShare:</p>
        <ul className="prohibited-list">
          <li>Violence, threats, or harassment toward other users</li>
          <li>Discrimination based on race, ethnicity, religion, gender, sexual orientation, disability, or age</li>
          <li>Sexual harassment or inappropriate conduct</li>
          <li>Fraud, theft, or dishonesty</li>
          <li>Illegal activities or substance use</li>
          <li>Sharing explicit or offensive content</li>
          <li>Impersonation or identity fraud</li>
          <li>Spam or unsolicited contact for commercial purposes</li>
        </ul>
      </section>

      <section>
        <h2>Consequences for Violations</h2>
        <p>
          Users who violate our community standards may face:
        </p>
        <ul className="consequences-list">
          <li><strong>Warning:</strong> First-time minor violations result in a warning.</li>
          <li><strong>Suspension:</strong> Temporary removal from the platform (24 hours to 30 days).</li>
          <li><strong>Permanent Ban:</strong> Removal from RideShare for serious or repeated violations.</li>
          <li><strong>Legal Action:</strong> Criminal violations are reported to law enforcement.</li>
          <li><strong>Account Restrictions:</strong> Limitation of certain features or reduced rating visibility.</li>
        </ul>
      </section>

      <section>
        <h2>User Ratings & Reviews</h2>
        <p>
          Our rating system helps maintain accountability:
        </p>
        <ul className="rating-items">
          <li>Users rate each other after every trip (1-5 stars).</li>
          <li>Ratings are visible to all platform users.</li>
          <li>Low-rated users may be restricted from using the platform.</li>
          <li>Users can report inaccurate or fraudulent ratings.</li>
          <li>Ratings are weighted based on recency and number of trips.</li>
        </ul>
      </section>

      <section>
        <h2>Dispute Resolution</h2>
        <p>
          If you have a dispute with another user:
        </p>
        <ol className="resolution-steps">
          <li>Contact the other party through the app to resolve the issue privately.</li>
          <li>If unresolved, submit a complaint to our Trust & Safety team.</li>
          <li>Provide evidence (messages, photos, documentation) to support your case.</li>
          <li>Our team will investigate and communicate their decision within 7-10 business days.</li>
          <li>You can appeal the decision if you disagree.</li>
        </ol>
      </section>

      <section>
        <h2>Report Violations</h2>
        <p>
          If you witness a violation of our community standards:
        </p>
        <div className="report-box">
          <h3>Report Immediately</h3>
          <p>Use the "Report User" feature in the app or contact:</p>
          <p>
            <strong>Email:</strong> <a href="mailto:trust@rideshare.com">trust@rideshare.com</a><br />
            <strong>Phone:</strong> <a href="tel:+1234567890">+1 (234) 567-890</a><br />
            <strong>Hours:</strong> 24/7 (We respond within 24 hours)
          </p>
        </div>
      </section>

      <section>
        <h2>Our Commitment</h2>
        <p>
          RideShare is committed to maintaining the highest standards of trust and safety. We invest heavily in 
          detection technology, community moderation, and victim support. Our goal is to create a platform where 
          everyone feels safe, respected, and valued.
        </p>
      </section>
    </div>
  )
}
