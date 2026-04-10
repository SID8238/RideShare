import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import './PolicyPages.css'

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    alert('Thank you for contacting us! We\'ll get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="policy-container container">
      <h1>Contact Us</h1>
      <p className="subtitle">We'd love to hear from you. Get in touch with our team.</p>

      <div className="contact-grid">
        <div className="contact-methods">
          <div className="contact-card">
            <Phone size={32} className="contact-icon" />
            <h3>Phone</h3>
            <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
            <p className="time">Monday - Friday, 9:00 AM - 6:00 PM EST</p>
          </div>

          <div className="contact-card">
            <Mail size={32} className="contact-icon" />
            <h3>Email</h3>
            <p><a href="mailto:support@rideshare.com">support@rideshare.com</a></p>
            <p className="time">Response within 24 hours</p>
          </div>

          <div className="contact-card">
            <MapPin size={32} className="contact-icon" />
            <h3>Office</h3>
            <p>123 Main St, New York, NY 10001</p>
            <p className="time">Visit us by appointment</p>
          </div>

          <div className="contact-card">
            <MessageSquare size={32} className="contact-icon" />
            <h3>Live Chat</h3>
            <p>Available in the app</p>
            <p className="time">24/7 Support</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a Message</h2>
          
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="How can we help?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more..."
              rows="6"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  )
}
