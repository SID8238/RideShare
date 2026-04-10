import { useState } from 'react'
import { MapPin, Calendar, Clock, Users, DollarSign, AlertCircle, CheckCircle } from 'lucide-react'
import './OfferRide.css'

export default function OfferRide() {
  // Complex local state mapping to every input field in the massive offer ride form
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    departureTime: '',
    seats: '4',
    price: '',
    carModel: '',
    carColor: '',
    carLicense: '',
    description: '',
    acceptPets: false,
    allowMusic: true,
    smoking: false,
    driver: 'You',
    image: '👤' // Default placeholder driver avatar
  })

  // State to track form validation errors before submission
  const [errors, setErrors] = useState({})
  // UI states for loading and success feedback
  const [submitted, setSubmitted] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  // Validates every strictly required property in the form
  const validateForm = () => {
    const newErrors = {}
    if (!formData.from.trim()) newErrors.from = 'Departure city is required'
    if (!formData.to.trim()) newErrors.to = 'Destination city is required'
    if (!formData.date) newErrors.date = 'Date is required'
    if (!formData.departureTime) newErrors.departureTime = 'Departure time is required'
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required'
    if (!formData.carModel.trim()) newErrors.carModel = 'Car model is required'
    if (!formData.carColor.trim()) newErrors.carColor = 'Car color is required'
    if (!formData.carLicense.trim()) newErrors.carLicense = 'License plate is required'
    
    // Custom check to ensure drivers cannot schedule rides in the past
    const selectedDate = new Date(formData.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selectedDate < today) newErrors.date = 'Date cannot be in the past'
    
    return newErrors
  }

  // Global property updater for both text inputs and checkboxes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Clear the specific error field dynamically as the user types a correction
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Final submission logic when clicking 'Post Your Ride'
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Stop the submission directly if any inputs fail the validation check
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      // 1. Fetch any previous mock rides created by the user from browser storage
      const existingRides = JSON.parse(localStorage.getItem('userRides') || '[]')
      
      // 2. Synthesize the form data into a strictly structured object matching the global 'allRides' schema
      const newRide = {
        ...formData,
        id: Date.now(), // Generate unique ID timestamp
        rating: 5.0, // Instantly set perfect test rating
        reviews: 0,
        verified: true, // Display verified badge
        seats: parseInt(formData.seats),
        price: parseFloat(formData.price),
        car: `${formData.carModel}, ${formData.carColor}`,
        from: formData.from,
        to: formData.to,
        time: formData.departureTime,
        createdAt: new Date().toISOString()
      }
      
      // 3. Save the payload back into storage so Searches can find it
      existingRides.push(newRide)
      localStorage.setItem('userRides', JSON.stringify(existingRides))
      
      // Trigger UI Success Banners
      setSubmitted(true)
      setSuccessMessage(`Ride from ${formData.from} to ${formData.to} posted successfully! 🎉`)
      
      // Allow 2 seconds before wiping the form slate clean for the next entry
      setTimeout(() => {
        setFormData({
          from: '', to: '', date: '', departureTime: '', seats: '4', price: '',
          carModel: '', carColor: '', carLicense: '', description: '',
          acceptPets: false, allowMusic: true, smoking: false, driver: 'You', image: '👤'
        })
        setSubmitted(false)
        setSuccessMessage('')
      }, 2000)
    } catch (error) {
      console.error('Error posting ride:', error)
      alert('Error posting ride. Please try again.')
    }
  }

  return (
    <div className="offer-ride-container container">
      <div className="offer-header">
        <h1>Offer a Ride</h1>
        <p>Share your journey and save on fuel costs</p>
      </div>

      {submitted && (
        <div className="success-banner">
          <CheckCircle size={24} color="#10b981" />
          <span>{successMessage}</span>
        </div>
      )}

      <div className="offer-content">
        <div className="offer-main">
          <form onSubmit={handleSubmit} className="offer-form">
            {/* Trip Information */}
            <div className="form-section">
              <h2>Trip Information</h2>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="from">
                    <MapPin size={18} /> From
                  </label>
                  <input
                    id="from"
                    type="text"
                    name="from"
                    placeholder="Departure city"
                    value={formData.from}
                    onChange={handleChange}
                  />
                  {errors.from && <span className="error-text">{errors.from}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="to">
                    <MapPin size={18} /> To
                  </label>
                  <input
                    id="to"
                    type="text"
                    name="to"
                    placeholder="Destination city"
                    value={formData.to}
                    onChange={handleChange}
                  />
                  {errors.to && <span className="error-text">{errors.to}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="date">
                    <Calendar size={18} /> Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                  {errors.date && <span className="error-text">{errors.date}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="departureTime">
                    <Clock size={18} /> Departure Time
                  </label>
                  <input
                    id="departureTime"
                    type="time"
                    name="departureTime"
                    value={formData.departureTime}
                    onChange={handleChange}
                  />
                  {errors.departureTime && <span className="error-text">{errors.departureTime}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="seats">
                    <Users size={18} /> Available Seats
                  </label>
                  <select
                    id="seats"
                    name="seats"
                    value={formData.seats}
                    onChange={handleChange}
                  >
                    <option value="1">1 Seat</option>
                    <option value="2">2 Seats</option>
                    <option value="3">3 Seats</option>
                    <option value="4">4 Seats</option>
                    <option value="5">5+ Seats</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="price">
                    <DollarSign size={18} /> Price per Seat
                  </label>
                  <input
                    id="price"
                    type="number"
                    name="price"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.50"
                    min="0"
                  />
                  {errors.price && <span className="error-text">{errors.price}</span>}
                </div>
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="form-section">
              <h2>Vehicle Information</h2>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="carModel">Car Model</label>
                  <input
                    id="carModel"
                    type="text"
                    name="carModel"
                    placeholder="e.g. Toyota Camry"
                    value={formData.carModel}
                    onChange={handleChange}
                  />
                  {errors.carModel && <span className="error-text">{errors.carModel}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="carColor">Car Color</label>
                  <input
                    id="carColor"
                    type="text"
                    name="carColor"
                    placeholder="e.g. Silver"
                    value={formData.carColor}
                    onChange={handleChange}
                  />
                  {errors.carColor && <span className="error-text">{errors.carColor}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="carLicense">License Plate</label>
                  <input
                    id="carLicense"
                    type="text"
                    name="carLicense"
                    placeholder="e.g. ABC123"
                    value={formData.carLicense}
                    onChange={handleChange}
                  />
                  {errors.carLicense && <span className="error-text">{errors.carLicense}</span>}
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="form-section">
              <h2>Additional Details</h2>

              <div className="form-group">
                <label htmlFor="description">Trip Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe your trip, route, and any special notes..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <div className="preferences">
                <h3>Preferences</h3>
                <div className="pref-grid">
                  <label className="pref-item">
                    <input
                      type="checkbox"
                      name="acceptPets"
                      checked={formData.acceptPets}
                      onChange={handleChange}
                    />
                    <span>Accept Pets</span>
                  </label>

                  <label className="pref-item">
                    <input
                      type="checkbox"
                      name="allowMusic"
                      checked={formData.allowMusic}
                      onChange={handleChange}
                    />
                    <span>Allow Music</span>
                  </label>

                  <label className="pref-item">
                    <input
                      type="checkbox"
                      name="smoking"
                      checked={formData.smoking}
                      onChange={handleChange}
                    />
                    <span>Allow Smoking</span>
                  </label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary btn-submit" disabled={submitted}>
              {submitted ? '✓ Ride Posted!' : 'Post Your Ride'}
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <div className="offer-sidebar">
          <div className="card tips-card">
            <h3>💡 Tips for a Great Ride</h3>
            <ul className="tips-list">
              <li>Be clear about your route and schedule</li>
              <li>Set a fair price for your route</li>
              <li>Include your car details accurately</li>
              <li>Respond to messages quickly</li>
              <li>Maintain a friendly attitude with passengers</li>
            </ul>
          </div>

          <div className="card pricing-card">
            <h3>💰 Pricing Guide</h3>
            <div className="pricing-table">
              <div className="pricing-row">
                <span>Distance</span>
                <span>Typical Price</span>
              </div>
              <div className="pricing-row">
                <span>0-50 km</span>
                <span>$5-15</span>
              </div>
              <div className="pricing-row">
                <span>50-150 km</span>
                <span>$15-40</span>
              </div>
              <div className="pricing-row">
                <span>150+ km</span>
                <span>$40+</span>
              </div>
            </div>
          </div>

          <div className="card safety-card">
            <h3>
              <AlertCircle size={18} /> Driver Safety
            </h3>
            <ul className="safety-list">
              <li>Verify passenger information</li>
              <li>Share your itinerary with someone</li>
              <li>Keep emergency contacts handy</li>
              <li>Follow traffic rules always</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}