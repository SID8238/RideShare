import { ArrowLeft } from 'lucide-react'
import './PolicyPages.css'

export default function TermsOfService({ onBack }) {
  return (
    <div className="policy-container container">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={20} /> Back
      </button>

      <div className="policy-content">
        <h1>Terms of Service</h1>
        <p className="last-updated">Last updated: April 10, 2026</p>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using RideShare, you accept and agree to be bound by the terms and provision of this agreement. 
            If you do not agree to abide by the foregoing, please do not use this service.
          </p>
        </section>

        <section>
          <h2>2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or software) on RideShare 
            for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, 
            and under this license you may not:
          </p>
          <ul>
            <li>Modifying or copying the materials</li>
            <li>Using the materials for any commercial purpose or for any public display</li>
            <li>Attempting to decompile or reverse engineer any software contained</li>
            <li>Removing any copyright or other proprietary notations</li>
            <li>Transferring the materials to another person or "mirroring" the materials</li>
            <li>Using the materials for any illegal purpose or in violation of any rules and regulations</li>
          </ul>
        </section>

        <section>
          <h2>3. Disclaimer</h2>
          <p>
            The materials on RideShare are provided on an 'as is' basis. RideShare makes no warranties, expressed or implied, 
            and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions 
            of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation.
          </p>
        </section>

        <section>
          <h2>4. Limitations</h2>
          <p>
            In no event shall RideShare or its suppliers be liable for any damages (including, without limitation, damages for loss 
            of data or profit, or due to business interruption) arising out of the use or inability to use the materials on RideShare, 
            even if RideShare or an authorized representative has been notified orally or in writing of the possibility of such damage.
          </p>
        </section>

        <section>
          <h2>5. Accuracy of Materials</h2>
          <p>
            The materials appearing on RideShare could include technical, typographical, or photographic errors. RideShare does not 
            warrant that any of the materials on its website are accurate, complete, or current. RideShare may make changes to the 
            materials contained on its website at any time without notice.
          </p>
        </section>

        <section>
          <h2>6. Vehicle and Driver Requirements</h2>
          <ul>
            <li>Drivers must be at least 18 years old and possess a valid driver's license</li>
            <li>Vehicles must be registered, insured, and in good working condition</li>
            <li>Drivers must pass background checks and vehicle inspections</li>
            <li>Both drivers and passengers agree to follow traffic laws and safety guidelines</li>
          </ul>
        </section>

        <section>
          <h2>7. User Conduct</h2>
          <p>Users agree to:</p>
          <ul>
            <li>Treat all users with respect and courtesy</li>
            <li>Not engage in discrimination or harassment</li>
            <li>Not use the service for illegal activities</li>
            <li>Not damage vehicles or property</li>
            <li>Follow all health and safety protocols</li>
          </ul>
        </section>

        <section>
          <h2>8. Payment Terms</h2>
          <p>
            Prices are in USD. Payments are processed securely. Users agree to accurate payment information. Refund policies 
            vary based on cancellation timing. All transactions are final unless otherwise specified.
          </p>
        </section>

        <section>
          <h2>9. Limitation of Liability</h2>
          <p>
            RideShare shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting 
            from your use of or inability to use the service.
          </p>
        </section>

        <section>
          <h2>10. Contact for Terms Questions</h2>
          <p>
            <strong>Email:</strong> legal@rideshare.com<br />
            <strong>Phone:</strong> +1 (234) 567-890
          </p>
        </section>
      </div>
    </div>
  )
}
