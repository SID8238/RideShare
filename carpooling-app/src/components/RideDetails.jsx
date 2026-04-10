import { ArrowLeft, Star, MapPin, Clock, Users, Phone, MessageCircle, AlertCircle } from 'lucide-react'
import './RideDetails.css'

export default function RideDetails({ ride, onBack }) {
  return (
    <div className="ride-details-container container">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={20} /> Back to Results
      </button>

      <div className="details-grid">
        <div className="details-main">
          {/* Driver Section */}
          <div className="card mb-4">
            <h2>About the Driver</h2>
            <div className="driver-section">
              <div className="driver-avatar-large">{ride.image}</div>
              <div className="driver-info-detail">
                <h3>{ride.driver}</h3>
                <div className="rating-detailed">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        fill={i < Math.floor(ride.rating) ? '#f59e0b' : '#e5e7eb'}
                        color={i < Math.floor(ride.rating) ? '#f59e0b' : '#e5e7eb'}
                      />
                    ))}
                  </div>
                  <span className="rating-text">{ride.rating} ({ride.reviews} reviews)</span>
                </div>
                <p className="driver-quote">Friendly and safe driver. Always on time!</p>
                <div className="verification-badges">
                  <span className="badge verified">✓ Email Verified</span>
                  <span className="badge verified">✓ Phone Verified</span>
                  <span className="badge verified">✓ Insurance Checked</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="card mb-4">
            <h2>Trip Details</h2>
            <div className="trip-details">
              <div className="trip-item">
                <MapPin size={20} className="trip-icon from" />
                <div>
                  <span className="trip-label">Departure</span>
                  <h4>{ride.from}</h4>
                  <p>{ride.date} at {ride.time}</p>
                </div>
              </div>

              <div className="trip-route">
                <div className="route-line"></div>
              </div>

              <div className="trip-item">
                <MapPin size={20} className="trip-icon to" />
                <div>
                  <span className="trip-label">Destination</span>
                  <h4>{ride.to}</h4>
                  <p>Approx. 3 hours 30 minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Car Details */}
          <div className="card mb-4">
            <h2>Vehicle Information</h2>
            <div className="car-details">
              <div className="car-icon">🚗</div>
              <div>
                <h4>{ride.car}</h4>
                <p>License: XXX123</p>
                <p>2022 Model | Clean & Comfortable Interior</p>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="card">
            <h2>Recent Reviews</h2>
            <div className="reviews-list">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="review-item">
                  <div className="review-header">
                    <span className="reviewer-name">User {i + 1}</span>
                    <div className="stars">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          fill="#f59e0b"
                          color="#f59e0b"
                        />
                      ))}
                    </div>
                  </div>
                  <p>Great ride! Driver was very friendly and the car was clean.</p>
                  <span className="review-date">2 weeks ago</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="details-sidebar">
          {/* Price Card */}
          <div className="card sticky-card">
            <div className="price-section">
              <div className="price-row">
                <span>Price per seat</span>
                <span className="price-value">${ride.price}</span>
              </div>
              <div className="price-row">
                <span>Seats available</span>
                <span className="price-value">{ride.seats}</span>
              </div>
              <div className="divider"></div>
              <div className="price-row total">
                <span>Total for 1 seat</span>
                <span className="price-value">${ride.price}</span>
              </div>
            </div>

            <button className="btn-primary w-full mt-3">
              Book This Ride
            </button>
          </div>

          {/* Contact Card */}
          <div className="card mt-3">
            <h3>Contact Driver</h3>
            <div className="contact-buttons">
              <button className="contact-btn">
                <MessageCircle size={18} /> Message
              </button>
              <button className="contact-btn">
                <Phone size={18} /> Call
              </button>
            </div>
          </div>

          {/* Safety Card */}
          <div className="card mt-3 safety-card">
            <h3>
              <AlertCircle size={18} /> Safety Tips
            </h3>
            <ul className="safety-list">
              <li>Always meet in a public place</li>
              <li>Share your trip details with friends</li>
              <li>Trust your instincts</li>
              <li>Check driver reviews carefully</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
