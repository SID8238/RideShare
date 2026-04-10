import { useState } from 'react'
import { X, Mail, Lock, AlertCircle } from 'lucide-react'
import './AddMemberModal.css' // We can reuse the same CSS for the modal structure

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Check against mock database and default admin
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const userExists = registeredUsers.find(
      u => u.email === formData.email && u.password === formData.password
    )

    if (userExists || (formData.email === 'admin@example.com' && formData.password === 'password123')) {
      onLoginSuccess()
      setFormData({ email: '', password: '' })
      onClose()
    } else {
      setError('Invalid email or password. Please try again.')
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container" style={{ maxWidth: '400px' }}>
        <div className="modal-content">
          <div className="modal-header">
            <h2>Welcome Back</h2>
            <button className="modal-close" onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="modal-form">
            {error && (
              <div style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <AlertCircle size={18} />
                {error}
              </div>
            )}
            
            <div style={{ marginBottom: '1.5rem', fontSize: '0.85rem', color: '#6b7280', padding: '0.75rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem' }}>
              <strong>Demo Credentials:</strong><br />
              Email: admin@example.com<br />
              Password: password123
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="login-email">
                <Mail size={18} /> Email Address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label htmlFor="login-password">
                <Lock size={18} /> Password
              </label>
              <input
                id="login-password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-footer">
              <button type="button" className="btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
