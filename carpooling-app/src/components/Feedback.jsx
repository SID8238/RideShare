import { Star } from 'lucide-react'
import { useState } from 'react'
import './PolicyPages.css'

export default function Feedback({ onBack }) {
  const [formData, setFormData] = useState({
    tripId: '',
    driverName: '',
    rating: 0,
    comment: '',
    category: 'general'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Feedback submitted:', formData)
    alert('Thank you for your feedback! We really appreciate it.')
    setFormData({ tripId: '', driverName: '', rating: 0, comment: '', category: 'general' })
  }

  const categories = [
    'General Feedback',
    'Driver Behavior',
    'Vehicle Condition',
    'Pricing Concern',
    'Feature Request',
    'Safety Issue',
    'Technical Problem',
    'Other'
  ]

  return (
    <div className="policy-container container">
      {onBack && (
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
      )}

      <h1>Share Your Feedback</h1>
      <p className="subtitle">Help us improve RideShare by sharing your experience</p>

      <div className="feedback-container">
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="category">Feedback Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat.toLowerCase().replace(' ', '-')}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="tripId">Trip ID (Optional)</label>
            <input
              id="tripId"
              type="text"
              name="tripId"
              value={formData.tripId}
              onChange={handleChange}
              placeholder="e.g., RIDE123456"
            />
          </div>

          <div className="form-group">
            <label htmlFor="driverName">Driver/User Name (Optional)</label>
            <input
              id="driverName"
              type="text"
              name="driverName"
              value={formData.driverName}
              onChange={handleChange}
              placeholder="Who is this feedback about?"
            />
          </div>

          <div className="form-group">
            <label>Rating (Optional)</label>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                >
                  <Star size={32} />
                </button>
              ))}
            </div>
            {formData.rating > 0 && (
              <p className="rating-text">{formData.rating === 5 ? 'Excellent!' : formData.rating === 4 ? 'Good!' : formData.rating === 3 ? 'Average' : formData.rating === 2 ? 'Poor' : 'Very Poor'}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="comment">Your Feedback *</label>
            <textarea
              id="comment"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Please share your detailed feedback..."
              rows="7"
              required
            ></textarea>
            <p className="char-count">{formData.comment.length}/1000</p>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Submit Feedback</button>
          </div>
        </form>

        <div className="feedback-info">
          <h3>Why Your Feedback Matters</h3>
          <ul>
            <li>✓ Helps us identify and fix issues</li>
            <li>✓ Improves our service quality</li>
            <li>✓ Shapes future features and updates</li>
            <li>✓ Makes the community safer and better</li>
            <li>✓ Shows us what you value most</li>
          </ul>

          <h3>What Happens Next</h3>
          <ol>
            <li>We review your feedback within 24-48 hours</li>
            <li>Our team investigates if action is needed</li>
            <li>We may follow up with you for more details</li>
            <li>We implement improvements based on patterns we see</li>
            <li>You see the benefits in future updates</li>
          </ol>

          <h3>Privacy</h3>
          <p>
            Your feedback is confidential and only viewed by our team members. We may use anonymized feedback 
            in reports or communications, but will never share identifying information.
          </p>
        </div>
      </div>
    </div>
  )
}
