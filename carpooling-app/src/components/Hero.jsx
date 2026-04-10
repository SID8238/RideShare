import React, { useState, useEffect } from 'react'
import { MapPin, Clock, Users, Plus } from 'lucide-react'
import './Hero.css'

const AnimatedNumber = ({ end, duration = 2500, decimals = 0, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = null
    let animationFrameId

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      // easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      
      setCount(easeProgress * end)
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }
    
    animationFrameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrameId)
  }, [end, duration])

  return <span>{prefix}{count.toFixed(decimals)}{suffix}</span>
}

export default function Hero({ onFindRides, onJoinClick }) {
  return (
    <section className="hero">
      <div className="hero-content container">
        <div className="hero-text">
          <span className="hero-badge">✨ Welcome to RideShare</span>
          <h1>Ride Smart, Save Big</h1>
          <p>Connect with fellow travelers. Share costs. Build community. Start your journey today with affordable, eco-friendly rides.</p>
          <div className="hero-buttons">
            <button className="btn-hero btn-primary" onClick={onFindRides}>
              Find a Ride
            </button>
            <button className="btn-hero btn-secondary" onClick={onJoinClick}>
              <Plus size={20} /> Join Community
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <h3><AnimatedNumber end={10} suffix="K+" /></h3>
            <p>Active Users</p>
          </div>
          <div className="stat">
            <h3><AnimatedNumber end={50} suffix="K+" /></h3>
            <p>Monthly Rides</p>
          </div>
          <div className="stat">
            <h3><AnimatedNumber end={4.8} decimals={1} suffix="/5" /></h3>
            <p>Avg Rating</p>
          </div>
          <div className="stat">
            <h3><AnimatedNumber end={2} prefix="$" suffix="M+" /></h3>
            <p>Saved</p>
          </div>
        </div>

        <div className="hero-features">
          <div className="feature-item">
            <div className="feature-icon">
              <MapPin size={32} />
            </div>
            <h3>Anywhere</h3>
            <p>Go anywhere with trusted riders</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <Clock size={32} />
            </div>
            <h3>Anytime</h3>
            <p>Flexible schedules that work</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <Users size={32} />
            </div>
            <h3>Safe & Verified</h3>
            <p>All drivers are verified</p>
          </div>
        </div>
      </div>
    </section>
  )
}