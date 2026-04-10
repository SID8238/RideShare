import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import './PolicyPages.css'

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null)

  const faqs = [
    {
      id: 1,
      question: 'How do I book a ride on RideShare?',
      answer: 'Simply go to the "Find a Ride" section, enter your departure and destination cities, select your travel date, and browse available rides. Click "Book This Ride" to confirm your booking.'
    },
    {
      id: 2,
      question: 'How much does a ride cost?',
      answer: 'Ride prices vary based on distance, vehicle type, and demand. Prices are displayed upfront before you book. You only pay the confirmed amount - no hidden fees.'
    },
    {
      id: 3,
      question: 'Can I cancel my booking?',
      answer: 'Yes, you can cancel up to 2 hours before the scheduled departure time for a full refund. Cancellations within 2 hours may incur a 50% cancellation fee.'
    },
    {
      id: 4,
      question: 'How do I offer a ride?',
      answer: 'Click on "Offer a Ride" in the main menu. Fill in your trip details (departure, destination, date, time, empty seats), vehicle information, and preferences. Your ride will be listed once approved.'
    },
    {
      id: 5,
      question: 'How are drivers verified?',
      answer: 'All drivers undergo background checks, provide valid driver\'s licenses, and have their vehicles inspected. We also verify insurance coverage to ensure your safety.'
    },
    {
      id: 6,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, digital wallets (Apple Pay, Google Pay), and bank transfers. Payments are securely processed and encrypted.'
    },
    {
      id: 7,
      question: 'Is my data safe on RideShare?',
      answer: 'Yes, we use industry-standard encryption and security protocols. Your personal and payment information is protected. See our Privacy Policy for details.'
    },
    {
      id: 8,
      question: 'What should I do if there\'s an issue with my ride?',
      answer: 'Contact our support team through the app or website. We\'re available 24/7 to help. For safety concerns, please contact us immediately.'
    },
    {
      id: 9,
      question: 'Can I rate and review drivers?',
      answer: 'Yes, after each trip, you can rate and review your driver. This helps maintain service quality. Similarly, drivers can rate passengers.'
    },
    {
      id: 10,
      question: 'How do I report a problem?',
      answer: 'Use the "Report Issue" button in the app, contact support via email (support@rideshare.com), or call our 24/7 hotline at +1 (234) 567-890.'
    },
    {
      id: 11,
      question: 'How do I create an account?',
      answer: 'Download our app or visit our website, click "Sign Up", enter your email or phone number, set a password, verify your identity, and complete your profile. You\'re ready to ride!'
    },
    {
      id: 12,
      question: 'What documents do I need to be a driver?',
      answer: 'You need a valid driver\'s license, vehicle registration, proof of insurance, and a clean driving record. For international users, a valid passport may also be required.'
    },
    {
      id: 13,
      question: 'Can groups book together?',
      answer: 'Yes! Groups can share a ride if there are enough available seats. Book together through the "Group Booking" option, and you\'ll be matched with a driver who can accommodate everyone.'
    },
    {
      id: 14,
      question: 'What is the age requirement for users?',
      answer: 'Passengers must be at least 18 years old to book through RideShare. Drivers must be 21 or older with a valid driver\'s license and at least 2 years of driving experience.'
    },
    {
      id: 15,
      question: 'How do I track my ride in real-time?',
      answer: 'Once your ride is confirmed, you\'ll see a live map showing your driver\'s current location, estimated arrival time, and route. You can share this information with emergency contacts.'
    },
    {
      id: 16,
      question: 'What happens if I lose something in the vehicle?',
      answer: 'Contact your driver through the app first. If they don\'t have it, report it to our support team with trip details. We\'ll help locate and retrieve your item.'
    },
    {
      id: 17,
      question: 'Are there discounts available?',
      answer: 'Yes! Use promo codes, enjoy discounts for frequent rides, refer friends for both shared rewards, and look for seasonal promotions. Check the app\'s offers section regularly.'
    },
    {
      id: 18,
      question: 'Can I choose my preferred vehicle type?',
      answer: 'Yes, you can filter rides by vehicle type (economy, comfort, premium). When offering rides, specify your vehicle type so matching is easier for passengers.'
    },
    {
      id: 19,
      question: 'What is your cancellation policy for drivers?',
      answer: 'Drivers can cancel up to 1 hour before departure for free. Cancellations within 1 hour may result in penalties. Repeated cancellations may affect your driver rating.'
    },
    {
      id: 20,
      question: 'How do I report a safety concern?',
      answer: 'Use the "SOS" button in the app to immediately alert authorities and our support team. You can also report concerns through chat support or call our emergency line. Your safety is our priority.'
    }
  ]

  return (
    <div className="policy-container container">
      <h1>Frequently Asked Questions</h1>
      <p className="subtitle">Find answers to common questions about RideShare</p>

      <div className="faq-container">
        {faqs.map((faq) => (
          <div key={faq.id} className="faq-item">
            <button
              className="faq-question"
              onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
            >
              <span>{faq.question}</span>
              <ChevronDown
                size={24}
                className={`chevron ${expandedId === faq.id ? 'expanded' : ''}`}
              />
            </button>
            {expandedId === faq.id && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
