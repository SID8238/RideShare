import { useState } from 'react'
import { Star, MapPin, Clock, Users, MessageCircle, Phone } from 'lucide-react'
import RideDetails from './RideDetails'
import './RidesList.css'

const mockRides = [
  {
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
    verified: true,
    image: '👨‍💼'
  },
  {
    id: 2,
    driver: 'Sarah Johnson',
    from: 'New York',
    to: 'Boston',
    date: '2024-04-15',
    time: '15:30',
    seats: 2,
    price: 22,
    rating: 4.8,
    reviews: 156,
    car: 'Honda Civic, Blue',
    verified: true,
    image: '👩‍💼'
  },
  {
    id: 3,
    driver: 'Mike Davis',
    from: 'New York',
    to: 'Boston',
    date: '2024-04-15',
    time: '16:00',
    seats: 4,
    price: 20,
    rating: 4.7,
    reviews: 412,
    car: 'Ford Focus, Black',
    verified: true,
    image: '👨‍🎓'
  },
  {
    id: 4,
    driver: 'Lisa Chen',
    from: 'New York',
    to: 'Boston',
    date: '2024-04-16',
    time: '08:00',
    seats: 1,
    price: 28,
    rating: 5.0,
    reviews: 89,
    car: 'Tesla Model 3, White',
    verified: true,
    image: '👩‍🔬'
  }
]

export default function RidesList({ searchQuery }) {
  // Retrieve custom rides created by the user from localStorage and append them to mock database
  const userRides = JSON.parse(localStorage.getItem('userRides') || '[]')
  const allRides = [...mockRides, ...userRides] // Combine static mock data with user-generated database
  
  // Component State
  const [rides, setRides] = useState(allRides) // Master reference array of rides
  const [selectedRide, setSelectedRide] = useState(null) // Tracks the ride currently opened into Detail View
  const [sortBy, setSortBy] = useState('price') // State for active sorting mode ('price', 'rating', 'time')
  const [filterRating, setFilterRating] = useState(0) // State for active rating filter threshold

  // Dynamically compute the list of visible rides based on current filters and search queries
  const filteredRides = rides
    // 1. Filter by minimum user rating threshold
    .filter(ride => ride.rating >= filterRating)
    // 2. Process search queries passed from SearchRides component
    .filter(ride => {
      // If no query was passed via props, display all available matches
      if (!searchQuery) return true
      
      // Perform case-insensitive string matching logic for destination/departure routing
      const fromMatch = !searchQuery.from || ride.from.toLowerCase().includes(searchQuery.from.toLowerCase())
      const toMatch = !searchQuery.to || ride.to.toLowerCase().includes(searchQuery.to.toLowerCase())
      // Perform direct equality checks for date and available seats
      const dateMatch = !searchQuery.date || ride.date === searchQuery.date
      const passengersMatch = !searchQuery.passengers || ride.seats >= parseInt(searchQuery.passengers)
      
      // Ride must satisfy all active search conditions to be rendered
      return fromMatch && toMatch && dateMatch && passengersMatch
    })
    // 3. Sort the final filtered array based on the active Sort property state
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price // Ascending (cheapest first)
      if (sortBy === 'rating') return b.rating - a.rating // Descending (highest rating first)
      if (sortBy === 'time') return a.time.localeCompare(b.time) // Chronological order
      return 0
    })

  return (
    <div className="rides-container container">
      {selectedRide ? (
        <RideDetails ride={selectedRide} onBack={() => setSelectedRide(null)} />
      ) : (
        <>
          <div className="rides-header">
            <h1>Available Rides</h1>
            <p>Found {filteredRides.length} rides matching your search</p>
          </div>

          <div className="rides-controls">
            <div className="control-group">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="price">Lowest Price</option>
                <option value="rating">Highest Rating</option>
                <option value="time">Earliest Time</option>
              </select>
            </div>

            <div className="control-group">
              <label>Minimum Rating:</label>
              <div className="filter-stars">
                {[0, 4, 4.5, 4.8].map(rating => (
                  <button
                    key={rating}
                    className={`filter-btn ${filterRating === rating ? 'active' : ''}`}
                    onClick={() => setFilterRating(rating)}
                  >
                    {rating === 0 ? 'All' : `${rating}+`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rides-grid">
            {filteredRides.map(ride => (
              <div key={ride.id} className="ride-card card">
                <div className="ride-header-info">
                  <div className="driver-info">
                    <div className="driver-avatar">{ride.image}</div>
                    <div className="driver-details">
                      <h3>{ride.driver}</h3>
                      <div className="rating">
                        <Star size={16} fill="#f59e0b" color="#f59e0b" />
                        <span>{ride.rating}</span>
                        <span className="reviews">({ride.reviews} reviews)</span>
                      </div>
                      {ride.verified && <span className="badge verified">✓ Verified</span>}
                    </div>
                  </div>
                </div>

                <div className="ride-details-info">
                  <div className="detail-row">
                    <MapPin size={18} color="#6366f1" />
                    <div>
                      <span className="label">From</span>
                      <span className="value">{ride.from}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <MapPin size={18} color="#6366f1" />
                    <div>
                      <span className="label">To</span>
                      <span className="value">{ride.to}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <Clock size={18} color="#6366f1" />
                    <div>
                      <span className="label">Time</span>
                      <span className="value">{ride.time}</span>
                    </div>
                  </div>
                  <div className="detail-row">
                    <Users size={18} color="#6366f1" />
                    <div>
                      <span className="label">Seats Available</span>
                      <span className="value">{ride.seats}</span>
                    </div>
                  </div>
                </div>

                <div className="car-info">
                  <p>🚗 {ride.car}</p>
                </div>

                <div className="ride-footer">
                  <div className="price">
                    <span className="amount">${ride.price}</span>
                    <span className="per-seat">per seat</span>
                  </div>
                  <div className="ride-actions">
                    <button 
                      className="btn-outline btn-small"
                      onClick={() => setSelectedRide(ride)}
                    >
                      View Details
                    </button>
                    <button className="btn-primary btn-small">Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}