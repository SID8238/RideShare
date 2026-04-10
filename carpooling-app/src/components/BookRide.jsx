import { ArrowLeft, MapPin, Clock, Users, CreditCard, AlertCircle, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import './PolicyPages.css'

export default function BookRide({ ride, onBack }) {
  const [passengers, setPassengers] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)

  const mockRide = ride || {
    id: 1,
    driver: 'John Smith',
    from: 'New York',
    to: 'Boston',
    date: '2024-04-15',
    time: '14:00',
    seats: 3,
    price: 25,
    rating: 4.9,
    reviews: 287,
    car: 'Toyota Camry, Silver',
    image: '👨‍💼'
  }

  const totalPrice = mockRide.price * passengers
  const tax = Math.round(totalPrice * 0.08 * 100) / 100
  const finalTotal = totalPrice + tax

  const handleBooking = (e) => {
    e.preventDefault()
    if (!agreedToTerms) {
      alert('Please agree to the terms and conditions')
      return
    }
    setBookingConfirmed(true)
  }

  if (bookingConfirmed) {
    return (
      <div className="policy-container container">
        <div className="confirmation-box">
          <CheckCircle size={64} className="success-icon" />
          <h1>Booking Confirmed!</h1>
          <p className="confirmation-number">Booking Reference: RB{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          
          <div className="confirmation-details">
            <h2>Trip Summary</h2>
            <div className="detail-row">
              <span>From:</span>
              <strong>{mockRide.from}</strong>
            </div>
            <div className="detail-row">
              <span>To:</span>
              <strong>{mockRide.to}</strong>
            </div>
            <div className="detail-row">
              <span>Date:</span>
              <strong>{mockRide.date}</strong>
            </div>
            <div className="detail-row">
              <span>Time:</span>
              <strong>{mockRide.time}</strong>
            </div>
            <div className="detail-row">
              <span>Passengers:</span>
              <strong>{passengers}</strong>
            </div>
            <div className="detail-row total">
              <span>Total Paid:</span>
              <strong>${finalTotal.toFixed(2)}</strong>
            </div>
          </div>

          <div className="confirmation-info">
            <h3>What's Next?</h3>
            <ul>
              <li>✓ You'll receive a confirmation email shortly</li>
              <li>✓ Driver will contact you 30 minutes before pickup</li>
              <li>✓ Share your location with emergency contacts</li>
              <li>✓ Have the booking reference ready on the day</li>
              <li>✓ Rate your experience after the trip</li>
            </ul>
          </div>

          <button className="btn-primary" onClick={onBack}>Back to Home</button>
        </div>
      </div>
    )
  }

  return (
    <div className="policy-container container">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={20} /> Back to Results
      </button>

      <div className="book-container">
        {/* Trip Details */}
        <div className="book-main">
          <div className="book-card">
            <h2>Trip Details</h2>
            
            <div className="trip-info">
              <div className="trip-point from">
                <MapPin size={24} />
                <div>
                  <p className="label">From</p>
                  <p className="location">{mockRide.from}</p>
                </div>
              </div>
              
              <div className="trip-arrow">→</div>
              
              <div className="trip-point to">
                <MapPin size={24} />
                <div>
                  <p className="label">To</p>
                  <p className="location">{mockRide.to}</p>
                </div>
              </div>
            </div>

            <div className="trip-meta">
              <div className="meta-item">
                <Clock size={18} />
                <div>
                  <p className="label">Date & Time</p>
                  <p>{mockRide.date} at {mockRide.time}</p>
                </div>
              </div>
              <div className="meta-item">
                <Users size={18} />
                <div>
                  <p className="label">Available Seats</p>
                  <p>{mockRide.seats} seats</p>
                </div>
              </div>
            </div>
          </div>

          {/* Driver Info */}
          <div className="book-card">
            <h2>Driver Information</h2>
            <div className="driver-info-book">
              <div className="driver-avatar">{mockRide.image}</div>
              <div className="driver-details">
                <h3>{mockRide.driver}</h3>
                <p className="rating">⭐ {mockRide.rating} ({mockRide.reviews} reviews)</p>
                <p className="car">🚗 {mockRide.car}</p>
              </div>
            </div>
          </div>

          {/* Safety Notice */}
          <div className="book-card safety-notice">
            <AlertCircle size={24} />
            <div>
              <h3>Safety Tips</h3>
              <ul>
                <li>Always verify the vehicle details before getting in</li>
                <li>Share your trip details with a trusted contact</li>
                <li>The driver will contact you 30 minutes before pickup</li>
                <li>If something feels wrong, trust your instincts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form className="book-form" onSubmit={handleBooking}>
          <h2>Complete Your Booking</h2>

          <div className="form-section">
            <label>Number of Passengers</label>
            <div className="passenger-selector">
              <button type="button" onClick={() => setPassengers(Math.max(1, passengers - 1))}>−</button>
              <input type="number" value={passengers} readOnly min="1" max={mockRide.seats} />
              <button type="button" onClick={() => setPassengers(Math.min(mockRide.seats, passengers + 1))}>+</button>
            </div>
            <p className="note">{mockRide.seats - passengers} seats available</p>
          </div>

          <div className="form-section">
            <label>Payment Method</label>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Credit/Debit Card</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Digital Wallet</span>
              </label>
              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === 'bank'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Bank Transfer</span>
              </label>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="price-breakdown">
            <div className="price-row">
              <span>${mockRide.price} × {passengers}</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <div className="price-row">
              <span>Tax (8%)</span>
              <strong>${tax.toFixed(2)}</strong>
            </div>
            <div className="price-row total">
              <span>Total</span>
              <strong>${finalTotal.toFixed(2)}</strong>
            </div>
          </div>

          {/* Terms Checkbox */}
          <label className="terms-checkbox">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              required
            />
            <span>
              I agree to the Terms of Service and Safety Guidelines
            </span>
          </label>

          <button type="submit" className="btn-primary btn-large">
            Confirm Booking
          </button>

          <p className="booking-note">
            You will receive a confirmation email with booking details and driver contact information.
          </p>
        </form>
      </div>
    </div>
  )
}
