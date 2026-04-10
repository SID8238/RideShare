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
  const [currentPage, setCurrentPage] = useState('home')
  const [userLogged, setUserLogged] = useState(false)
  const [showAddMemberModal, setShowAddMemberModal] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState(null)

  const handleNavigation = (page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
    // Clear search query if navigating back to home directly
    if (page === 'home') {
      setSearchQuery(null)
    }
  }

  const handleLogout = () => {
    setUserLogged(false)
    setCurrentPage('home')
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    handleNavigation('search')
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