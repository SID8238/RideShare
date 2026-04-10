import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Phone, Mail } from 'lucide-react'
import './ChatSupport.css'

export default function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hi! 👋 Welcome to RideShare Support. How can we help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    setInputValue('')

    setTimeout(() => {
      const botResponses = [
        'That\'s a great question! Let me help you with that.',
        'I understand. Our support team will get back to you shortly.',
        'Thank you for reaching out! We\'re here to help.',
        'Is there anything else I can assist you with?',
        'I appreciate your feedback. We\'ll look into that.',
        'For complex issues, would you like to speak with our team?'
      ]

      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)]
      const botMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    }, 500)
  }

  const handleQuickReply = (message) => {
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])

    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: 'Got it! I\'ll help you with that right away.',
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    }, 500)
  }

  return (
    <>
      {/* Chat Widget */}
      <div className={`chat-widget ${isOpen ? 'open' : ''}`}>
        {isOpen && (
          <div className="chat-container">
            {/* Header */}
            <div className="chat-header">
              <div className="chat-header-content">
                <div className="chat-avatar">💬</div>
                <div>
                  <h3>RideShare Support</h3>
                  <p className="status">Always here to help</p>
                </div>
              </div>
              <button
                className="chat-close-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="chat-messages">
              {messages.map((message) => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div className="message-content">
                    <p>{message.text}</p>
                    <span className="message-time">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="quick-replies">
              <button
                className="quick-reply-btn"
                onClick={() => handleQuickReply('Booking help')}
              >
                Booking help
              </button>
              <button
                className="quick-reply-btn"
                onClick={() => handleQuickReply('Safety concerns')}
              >
                Safety concerns
              </button>
              <button
                className="quick-reply-btn"
                onClick={() => handleQuickReply('Payment issue')}
              >
                Payment issue
              </button>
              <button
                className="quick-reply-btn"
                onClick={() => handleQuickReply('Report a problem')}
              >
                Report problem
              </button>
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="chat-input-form">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="chat-input"
              />
              <button type="submit" className="chat-send-btn" title="Send message">
                <Send size={18} />
              </button>
            </form>

            {/* Contact Options */}
            <div className="chat-contact-options">
              <a href="tel:+1234567890" className="contact-option phone">
                <Phone size={16} />
                <span>Call Support</span>
              </a>
              <a href="mailto:support@rideshare.com" className="contact-option email">
                <Mail size={16} />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Floating Button */}
      {!isOpen && (
        <button
          className="chat-floating-btn"
          onClick={() => setIsOpen(true)}
          title="Open chat support"
        >
          <MessageCircle size={24} />
          <span className="chat-badge">1</span>
        </button>
      )}
    </>
  )
}
