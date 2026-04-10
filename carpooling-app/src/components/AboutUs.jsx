import { Award, Users, TrendingUp, Heart } from 'lucide-react'
import './PolicyPages.css'

export default function AboutUs() {
  return (
    <div className="policy-container container">
      <h1>About RideShare</h1>

      <section className="hero-section">
        <h2>Our Mission</h2>
        <p>
          To make sustainable, affordable, and convenient carpooling available to everyone, while building a community 
          of trusted drivers and passengers who value safety, sustainability, and savings.
        </p>
      </section>

      <section>
        <h2>Our Story</h2>
        <p>
          RideShare was founded in 2020 with a simple vision: to transform how people commute by connecting drivers and 
          passengers heading in the same direction. What started as a local initiative has grown into a thriving platform 
          serving thousands of users across the country.
        </p>
        <p>
          We believe in the power of shared journeys - not just for financial savings, but for environmental impact, 
          social connections, and community building. Every ride shared is a step toward a more sustainable future.
        </p>
      </section>

      <section>
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <Heart size={32} className="value-icon" />
            <h3>Safety First</h3>
            <p>Your safety is our top priority. Rigorous verification and continuous monitoring.</p>
          </div>
          <div className="value-card">
            <TrendingUp size={32} className="value-icon" />
            <h3>Sustainability</h3>
            <p>Reducing carbon footprint through shared transportation and eco-friendly practices.</p>
          </div>
          <div className="value-card">
            <Users size={32} className="value-icon" />
            <h3>Community</h3>
            <p>Building meaningful connections between drivers, passengers, and local communities.</p>
          </div>
          <div className="value-card">
            <Award size={32} className="value-icon" />
            <h3>Excellence</h3>
            <p>Continuous improvement and delivering exceptional service to every user.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>By The Numbers</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>50,000+</h3>
            <p>Active Users</p>
          </div>
          <div className="stat-card">
            <h3>100,000+</h3>
            <p>Completed Trips</p>
          </div>
          <div className="stat-card">
            <h3>$2M+</h3>
            <p>Savings for Users</p>
          </div>
          <div className="stat-card">
            <h3>50K Tons</h3>
            <p>CO2 Saved</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Our Team</h2>
        <p>
          RideShare is powered by a dedicated team of professionals passionate about sustainable transportation, 
          technology, and customer service. From engineers to community managers, everyone on our team is committed 
          to making RideShare the most trusted carpooling platform.
        </p>
      </section>

      <section>
        <h2>Awards & Recognition</h2>
        <ul className="awards-list">
          <li>Best Carpooling App 2024 - TechReview Magazine</li>
          <li>Most Trusted Platform 2024 - Consumer Choice Awards</li>
          <li>Sustainability Leader 2024 - Green Transportation Coalition</li>
          <li>Top User Experience Design 2023 - App Design Awards</li>
        </ul>
      </section>

      <section>
        <h2>Contact Us</h2>
        <p>
          <strong>Email:</strong> hello@rideshare.com<br />
          <strong>Phone:</strong> +1 (234) 567-890<br />
          <strong>Address:</strong> 123 Main St, New York, NY 10001<br />
          <strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM EST
        </p>
      </section>
    </div>
  )
}
