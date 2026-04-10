import { Shield, AlertTriangle, CheckCircle, Phone } from 'lucide-react'
import './PolicyPages.css'

export default function SafetyCenter() {
  return (
    <div className="policy-container container">
      <h1>Safety Center</h1>
      <p className="subtitle">Your safety is our top priority. Learn how we keep you safe on RideShare.</p>

      <section>
        <h2>Our Safety Commitment</h2>
        <p>
          RideShare has implemented comprehensive safety measures to protect both drivers and passengers. 
          We continuously invest in technology and policies to maintain a safe community.
        </p>
      </section>

      <section>
        <h2>Driver & Passenger Verification</h2>
        <div className="safety-checklist">
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>Background Checks</h3>
              <p>All drivers undergo comprehensive background checks including criminal and driving record reviews.</p>
            </div>
          </div>
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>License Verification</h3>
              <p>Valid driver's licenses are verified through state DMV databases.</p>
            </div>
          </div>
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>Vehicle Inspection</h3>
              <p>All vehicles pass safety and mechanical inspections before drivers can offer rides.</p>
            </div>
          </div>
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>Insurance Verification</h3>
              <p>Proof of valid insurance coverage is required for all drivers.</p>
            </div>
          </div>
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>Identity Verification</h3>
              <p>Photo ID verification ensures users are who they claim to be.</p>
            </div>
          </div>
          <div className="safety-item">
            <CheckCircle size={24} />
            <div>
              <h3>Continuous Monitoring</h3>
              <p>We continuously monitor for suspicious activity and flag concerning behavior.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>In-Trip Safety Features</h2>
        <div className="safety-checklist">
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Real-Time GPS Tracking</h3>
              <p>Share your trip location with trusted contacts in real-time.</p>
            </div>
          </div>
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Emergency Button</h3>
              <p>Quick access to emergency services with one tap.</p>
            </div>
          </div>
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Ride Receipts</h3>
              <p>Detailed trip information saved for your records.</p>
            </div>
          </div>
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Driver Rating</h3>
              <p>See driver ratings and reviews before booking.</p>
            </div>
          </div>
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Communication Tools</h3>
              <p>Direct messaging and calling within the app.</p>
            </div>
          </div>
          <div className="safety-item">
            <Shield size={24} />
            <div>
              <h3>Trip Sharing</h3>
              <p>Automatically share trip details with emergency contacts.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2>Safety Tips for Passengers</h2>
        <ul className="tips-list">
          <li>Always ride in the back seat. Front seat riding is not allowed.</li>
          <li>Trust your instincts - if something feels off, request to get out at a safe location.</li>
          <li>Share your trip details with family or friends before you ride.</li>
          <li>Keep your belongings with you at all times.</li>
          <li>Do not accept rides from drivers with poor ratings.</li>
          <li>Confirm the vehicle make, model, and license plate before getting in.</li>
          <li>If your driver takes an unexpected route, ask about it immediately.</li>
          <li>Report any concerning behavior using the in-app report feature.</li>
        </ul>
      </section>

      <section>
        <h2>Safety Tips for Drivers</h2>
        <ul className="tips-list">
          <li>Keep your vehicle well-maintained and clean.</li>
          <li>Maintain professional conduct at all times.</li>
          <li>Follow all traffic laws and speed limits.</li>
          <li>Keep the inside of your vehicle safe and appropriate.</li>
          <li>Do not share personal phone numbers or addresses.</li>
          <li>Report any concerning passenger behavior.</li>
          <li>Keep your vehicle insured and documentation current.</li>
          <li>Maintain a professional appearance.</li>
        </ul>
      </section>

      <section className="alert-section">
        <h2>Report Safety Concerns</h2>
        <p>
          If you experience or witness unsafe behavior, report it immediately to our safety team:
        </p>
        <div className="alert-box">
          <AlertTriangle size={32} />
          <div>
            <h3>24/7 Safety Hotline</h3>
            <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
            <p>Email: <a href="mailto:safety@rideshare.com">safety@rideshare.com</a></p>
          </div>
        </div>
      </section>
    </div>
  )
}
