import { useState } from 'react'
import { MapPin, Calendar } from 'lucide-react'
import './SearchRides.css'

export default function SearchRides({ onSearch }) {
  // Local state to manage exactly what the user is typing into the form
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: '1'
  })

  // Global event handler to update the correct state property whenever ANY input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Quality of Life Feature: Swaps "From" and "To" input values with each other
  const handleSwap = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }))
  }

  // Triggers when the user hits the Search button to find rides
  const handleSearch = (e) => {
    e.preventDefault() // Prevents the browser from instantly reloading the page on submit
    
    // Safely emit the search event parameters upwards to App.jsx
    // so it can tell RidesList.jsx exactly what to filter
    if (onSearch) {
      onSearch(formData)
    }
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-card">
          <h2>Find a Ride</h2>
          <form onSubmit={handleSearch} className="search-form">
            <div className="form-row">
              <div className="form-group">
                <label>From</label>
                <div className="input-wrapper">
                  <MapPin size={18} className="input-icon" />
                  <input
                    type="text"
                    name="from"
                    placeholder="Departure city"
                    value={formData.from}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="swap-btn" onClick={handleSwap} title="Swap locations">
                ⇅
              </div>

              <div className="form-group">
                <label>To</label>
                <div className="input-wrapper">
                  <MapPin size={18} className="input-icon" />
                  <input
                    type="text"
                    name="to"
                    placeholder="Destination city"
                    value={formData.to}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Date</label>
                <div className="input-wrapper">
                  <Calendar size={18} className="input-icon" />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Passengers</label>
                <select
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5+ Passengers</option>
                </select>
              </div>

              <div className="form-group">
                <label>&nbsp;</label>
                <button type="submit" className="btn-search">
                  🔍 Search
                </button>
              </div>
            </div>
          </form>

          <div className="toggle-section">
            <label className="toggle">
              <input type="checkbox" defaultChecked />
              <span>Show flexible dates</span>
            </label>
            <label className="toggle">
              <input type="checkbox" defaultChecked />
              <span>Recently posted</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  )
}