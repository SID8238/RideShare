import { useState } from 'react'
import { MapPin, Calendar } from 'lucide-react'
import './SearchRides.css'

export default function SearchRides({ onSearch }) {
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: '1'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSwap = () => {
    setFormData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }))
  }

  const handleSearch = (e) => {
    e.preventDefault()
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