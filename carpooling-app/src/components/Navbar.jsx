import { useState } from 'react'
import { Menu, X, LogOut, User, UserPlus } from 'lucide-react'
import './Navbar.css'

export default function Navbar({ currentPage, onNavigate, userLogged, onLogin, onLogout, onOpenAddMember }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container container flex-between">
        <div className="navbar-brand" onClick={() => onNavigate('home')}>
          <span className="brand-icon">🚗</span>
          <span className="brand-name">RideShare</span>
        </div>

        <div className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>

        <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <li>
            <a 
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => {
                onNavigate('home')
                setMobileMenuOpen(false)
              }}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${currentPage === 'search' ? 'active' : ''}`}
              onClick={() => {
                onNavigate('search')
                setMobileMenuOpen(false)
              }}
            >
              Find Rides
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${currentPage === 'offer' ? 'active' : ''}`}
              onClick={() => {
                onNavigate('offer')
                setMobileMenuOpen(false)
              }}
            >
              Offer a Ride
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${currentPage === 'faq' ? 'active' : ''}`}
              onClick={() => {
                onNavigate('faq')
                setMobileMenuOpen(false)
              }}
            >
              FAQ
            </a>
          </li>

          {userLogged ? (
            <>
              <li>
                <a 
                  className={`nav-link ${currentPage === 'profile' ? 'active' : ''}`}
                  onClick={() => {
                    onNavigate('profile')
                    setMobileMenuOpen(false)
                  }}
                >
                  <User size={18} /> Profile
                </a>
              </li>
              <li>
                <button 
                  className="nav-link logout-btn"
                  onClick={() => {
                    onLogout()
                    setMobileMenuOpen(false)
                  }}
                >
                  <LogOut size={18} /> Logout
                </button>
              </li>
            </>
          ) : (
            <li className="auth-buttons">
              <button 
                className="nav-link login-btn"
                onClick={() => {
                  if (onLogin) onLogin()
                  setMobileMenuOpen(false)
                }}
              >
                Login
              </button>
              <button 
                className="btn-primary nav-auth-btn"
                onClick={() => {
                  onOpenAddMember()
                  setMobileMenuOpen(false)
                }}
              >
                <UserPlus size={18} /> Join Now
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}