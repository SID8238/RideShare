# RideShare - Carpooling & Ride Sharing Platform

A modern, user-friendly carpooling and ride-sharing website built with React, Vite, HTML, CSS, and JavaScript.

## Features

✨ **Core Features:**
- 🔍 Find available rides with advanced filters
- 🚗 Offer your rides to other users
- 👤 User profile management
- ⭐ Rating and review system
- 💰 Wallet and payment management
- 🔒 Verified driver system
- 📱 Fully responsive design
- ✅ Safety tips and verification badges

## Tech Stack

- **Frontend Framework:** React 18.2.0
- **Build Tool:** Vite 5.0.10
- **UI Icons:** Lucide React 0.294.0
- **Styling:** Modern CSS3 with CSS Variables
- **Node.js:** Required for development

## Project Structure

```
carpooling-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx & Navbar.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── SearchRides.jsx & SearchRides.css
│   │   ├── RidesList.jsx & RidesList.css
│   │   ├── RideDetails.jsx & RideDetails.css
│   │   ├── OfferRide.jsx & OfferRide.css
│   │   ├── UserProfile.jsx & UserProfile.css
│   │   ├── Footer.jsx & Footer.css
│   ├── App.jsx & App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd "d:\WEB Project\carpooling-app"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Project

### Development Server
```bash
npm run dev
```
The application will start at `http://localhost:5173/`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Pages & Features

### 1. **Home Page** (`/`)
   - Hero section with attractive banner
   - Key statistics (users, rides, ratings, savings)
   - Quick search box for finding rides
   - Feature highlights

### 2. **Find Rides** (`/search`)
   - Advanced ride search with filters
   - Sort by price, rating, or time
   - Ride cards with driver info
   - Click "View Details" for comprehensive ride information
   - Book ride functionality

### 3. **Ride Details** (`/details`)
   - Complete driver profile
   - Detailed trip information with timeline
   - Vehicle information
   - Customer reviews and ratings
   - Contact driver options
   - Safety tips
   - Pricing breakdown

### 4. **Offer a Ride** (`/offer`)
   - Comprehensive ride posting form
   - Trip details (from, to, date, time, seats)
   - Vehicle information
   - Trip preferences (pets, music, smoking)
   - Pricing guide and tips
   - Driver safety information

### 5. **User Profile** (`/profile`)
   - User statistics (trips, rating, acceptance rate)
   - Wallet balance management
   - Recent trips and reviews
   - Account settings
   - Verification status
   - Quick actions menu

## Customization

### Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #f59e0b;
  --danger-color: #ef4444;
  --success-color: #10b981;
  /* ... other colors ... */
}
```

### Content
- Mock ride data in `RidesList.jsx` - Replace with API integration
- Mock driver data in `RideDetails.jsx`
- User data in `UserProfile.jsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- High contrast text
- Responsive design for all screen sizes

## Performance

- Optimized for fast loading
- Minimal CSS for quick rendering
- Lazy loading ready structure
- Clean, maintainable code

## Future Enhancements

- [ ] User authentication system
- [ ] Real-time notifications
- [ ] Map integration (Google Maps/Mapbox)
- [ ] Payment gateway integration
- [ ] Chat functionality
- [ ] Rating system database
- [ ] Admin dashboard
- [ ] Mobile app version

## License

This project is open source and available under the MIT License.

## Support

For support, email support@rideshare.com or create an issue on GitHub.

## Contributing

Contributions are welcome! Please follow the existing code style and create pull requests for any improvements.

---

**Made with ❤️ by the RideShare Team**
