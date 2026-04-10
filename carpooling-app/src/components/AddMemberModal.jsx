import { useState } from 'react'
import { X, User, Mail, Phone, MapPin, Car } from 'lucide-react'
import './AddMemberModal.css'

export default function AddMemberModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    carModel: '',
    role: 'passenger'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Save new user credentials so they can login
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    registeredUsers.push(formData)
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers))

    setFormData({
      name: '',
      email: '',
      password: '',
      phone: '',
      address: '',
      carModel: '',
      role: 'passenger'
    })
    onClose()
    
    // Alert user that sign up is successful
    alert('Signup successful! You can now login with your credentials.')
  }

  if (!isOpen) return null

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container">
        <div className="modal-content">
          <div className="modal-header">
            <h2>Join Our Community</h2>
            <button className="modal-close" onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">
                  <User size={18} /> Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <Mail size={18} /> Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="signup-password">
                  <User size={18} /> Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  <Phone size={18} /> Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">
                  <MapPin size={18} /> City/Address
                </label>
                <input
                  id="address"
                  type="text"
                  name="address"
                  placeholder="Your city or neighborhood"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Select Your Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="passenger">Passenger (Looking for rides)</option>
                  <option value="driver">Driver (Offering rides)</option>
                  <option value="both">Both (Driver & Passenger)</option>
                </select>
              </div>

              {formData.role !== 'passenger' && (
                <div className="form-group">
                  <label htmlFor="carModel">
                    <Car size={18} /> Car Model
                  </label>
                  <input
                    id="carModel"
                    type="text"
                    name="carModel"
                    placeholder="e.g., Toyota Camry"
                    value={formData.carModel}
                    onChange={handleChange}
                    required={formData.role !== 'passenger'}
                  />
                </div>
              )}
            </div>

            <div className="form-footer">
              <button type="button" className="btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Join Community
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
