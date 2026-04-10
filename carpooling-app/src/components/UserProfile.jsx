import { UserCircle, MapPin, Star, LogOut, CreditCard, Settings, Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react'
import './UserProfile.css'

export default function UserProfile({ onLogout }) {
  return (
    <div className="profile-container container">
      <div className="profile-header">
        <div className="profile-banner"></div>
        <div className="profile-info">
          <div className="profile-avatar">👤</div>
          <div className="profile-text">
            <h1>John Doe</h1>
            <p>Member since March 2024</p>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        {/* Main Content */}
        <div className="profile-main">
          {/* Stats */}
          <div className="stats-section card">
            <div className="stat-item">
              <h3>247</h3>
              <p>Trips</p>
            </div>
            <div className="stat-item">
              <h3>4.9</h3>
              <p>Rating</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Acceptance</p>
            </div>
            <div className="stat-item">
              <h3>$1,240</h3>
              <p>Saved</p>
            </div>
          </div>

          {/* Recent Trips */}
          <div className="card">
            <h2>Recent Trips</h2>
            <div className="trips-list">
              {[1, 2, 3].map(i => (
                <div key={i} className="trip-card">
                  <div className="trip-date">
                    <span className="date">Apr {i}</span>
                    <span className="status">Completed</span>
                  </div>
                  <div className="trip-info">
                    <MapPin size={16} />
                    <div>
                      <p>New York → Boston</p>
                      <span className="trip-price">$25</span>
                    </div>
                  </div>
                  <div className="trip-rating">
                    <Star size={16} fill="var(--secondary-color)" color="var(--secondary-color)" />
                    <span>5.0</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="card">
            <h2>Reviews & Feedback</h2>
            <div className="reviews-section">
              {[1, 2].map(i => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <div>
                      <p className="reviewer-name">Sarah J.</p>
                      <span className="review-date">2 weeks ago</span>
                    </div>
                    <div className="review-stars">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          fill="var(--secondary-color)"
                          color="var(--secondary-color)"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="review-text">Great driver, very friendly and punctual!</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="profile-sidebar">
          {/* Social Media Profiles */}
          <div className="card social-profiles-card">
            <h3>Social Profiles</h3>
            <p className="social-subtitle">Connect your social accounts for verification</p>
            <div className="social-connections">
              <a href="https://facebook.com/johndoe" target="_blank" rel="noopener noreferrer" className="social-connection facebook">
                <Facebook size={20} />
                <span>Facebook</span>
                <ExternalLink size={16} />
              </a>
              <a href="https://twitter.com/johndoe" target="_blank" rel="noopener noreferrer" className="social-connection twitter">
                <Twitter size={20} />
                <span>Twitter</span>
                <ExternalLink size={16} />
              </a>
              <a href="https://instagram.com/johndoe" target="_blank" rel="noopener noreferrer" className="social-connection instagram">
                <Instagram size={20} />
                <span>Instagram</span>
                <ExternalLink size={16} />
              </a>
              <a href="https://linkedin.com/in/johndoe" target="_blank" rel="noopener noreferrer" className="social-connection linkedin">
                <Linkedin size={20} />
                <span>LinkedIn</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card actions-card">
            <h3>Quick Actions</h3>
            <button className="action-btn">
              <MapPin size={18} /> Find a Ride
            </button>
            <button className="action-btn">
              ⭐ Offer a Ride
            </button>
            <button className="action-btn">
              📱 My Bookings
            </button>
            <button className="action-btn">
              💬 Messages
            </button>
          </div>

          {/* Account Settings */}
          <div className="card settings-card">
            <h3>
              <Settings size={18} /> Account Settings
            </h3>
            <div className="settings-list">
              <a href="#" className="settings-item">
                <UserCircle size={18} /> Edit Profile
              </a>
              <a href="#" className="settings-item">
                <CreditCard size={18} /> Payment Method
              </a>
              <a href="#" className="settings-item">
                ⚙️ Preferences
              </a>
              <a href="#" className="settings-item">
                🔒 Privacy & Safety
              </a>
              <a href="#" className="settings-item">
                📋 Support
              </a>
            </div>
          </div>

          {/* Wallet */}
          <div className="card wallet-card">
            <h3>
              <CreditCard size={18} /> Wallet
            </h3>
            <div className="wallet-balance">
              <span>Balance</span>
              <h2>$125.50</h2>
            </div>
            <button className="btn-primary w-full mt-2 mb-1">Add Funds</button>
            <button className="btn-outline w-full">Withdraw</button>
          </div>

          {/* Verification */}
          <div className="card verification-card">
            <h3>Verification Status</h3>
            <div className="verification-items">
              <div className="verify-item verified">
                <span>✓ Email</span>
              </div>
              <div className="verify-item verified">
                <span>✓ Phone</span>
              </div>
              <div className="verify-item verified">
                <span>✓ Identity</span>
              </div>
              <div className="verify-item">
                <span>⚠ Insurance</span>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button className="btn-secondary logout-btn" onClick={onLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </div>
  )
}
