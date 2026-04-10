import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchRides from './components/SearchRides'
import RidesList from './components/RidesList'
import OfferRide from './components/OfferRide'
import UserProfile from './components/UserProfile'
import FAQ from './components/FAQ'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfService from './components/TermsOfService'
import Footer from './components/Footer'
import AddMemberModal from './components/AddMemberModal'
import LoginModal from './components/LoginModal'
import ChatSupport from './components/ChatSupport'
import './App.css'

export default function App() {
  // Application State
  const [currentPage, setCurrentPage] = useState('home') // Tracks the currently active page view
  const [userLogged, setUserLogged] = useState(false) // Tracks if a user is currently authenticated
  const [showAddMemberModal, setShowAddMemberModal] = useState(false) // Controls visibility of Signup modal
  const [showLoginModal, setShowLoginModal] = useState(false) // Controls visibility of Login modal
  const [searchQuery, setSearchQuery] = useState(null) // Stores current search context to filter rides

  // Event handler for routing between components manually
  const handleNavigation = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0) // Scroll to top on new page load
    
    // Clear search query if navigating back to home directly
    if (page === 'home') {
      setSearchQuery(null)
    }
  }

  // Event handler to wipe authentication locally
  const handleLogout = () => {
    setUserLogged(false) // De-authenticate user
    setCurrentPage('home') // Always dump user to homepage on logout
  }

  // Event handler for passing search queries from 'SearchRides' component to the 'RidesList' view
  const handleSearch = (query) => {
    setSearchQuery(query) // Save the parameters (Date, Passengers, From, To)
    handleNavigation('search') // Automatically swap the active view to search list
  }

  return (
    <div className="app">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigation}
        userLogged={userLogged}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        onOpenAddMember={() => setShowAddMemberModal(true)}
      />
      
      <main className="main-content">
        {currentPage === 'home' && (
          <>
            <Hero onFindRides={() => handleNavigation('search')} onJoinClick={() => setShowAddMemberModal(true)} />
            <SearchRides onSearch={handleSearch} />
          </>
        )}

        {currentPage === 'search' && (
          <RidesList searchQuery={searchQuery} />
        )}

        {currentPage === 'offer' && (
          <OfferRide />
        )}

        {currentPage === 'profile' && (
          <UserProfile onLogout={handleLogout} />
        )}

        {currentPage === 'faq' && (
          <FAQ />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPolicy />
        )}

        {currentPage === 'terms' && (
          <TermsOfService />
        )}
      </main>

      <Footer onNavigate={handleNavigation} />
      <AddMemberModal isOpen={showAddMemberModal} onClose={() => setShowAddMemberModal(false)} />
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLoginSuccess={() => setUserLogged(true)} />
      <ChatSupport />
    </div>
  )
}