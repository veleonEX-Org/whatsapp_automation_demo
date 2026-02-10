import React from 'react';
import { motion } from 'framer-motion';
import { Home, MapPin, Phone, MessageCircle, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import './App.css';

const PROPERTIES = [
  {
    id: 1,
    title: '3 Bedroom Apartment',
    location: 'Lekki Phase 1, Lagos',
    price: '₦25,000,000',
    image: '/assets/property1.png',
    features: ['3 Beds', '3 Baths', '2 Parking'],
    whatsappMsg: "Hello, I’m interested in the 3 Bedroom Apartment in Lekki Phase 1 listed on your website."
  },
  {
    id: 2,
    title: 'Luxury Waterfront Villa',
    location: 'Banana Island, Lagos',
    price: '₦150,000,000',
    image: '/assets/property2.png',
    features: ['5 Beds', '6 Baths', 'Infinity Pool'],
    whatsappMsg: "Hello, I’m interested in the Luxury Waterfront Villa in Banana Island listed on your website."
  },
  {
    id: 3,
    title: 'Modern Urban Loft',
    location: 'Victoria Island, Lagos',
    price: '₦45,000,000',
    image: '/assets/property3.png',
    features: ['2 Beds', '2 Baths', 'Gym Access'],
    whatsappMsg: "Hello, I’m interested in the Modern Urban Loft in Victoria Island listed on your website."
  },
  {
    id: 4,
    title: 'Garden Maisonette',
    location: 'Ikoyi, Lagos',
    price: '₦85,000,000',
    image: '/assets/property4.png',
    features: ['4 Beds', '4 Baths', 'Private Garden'],
    whatsappMsg: "Hello, I’m interested in the Garden Maisonette in Ikoyi listed on your website."
  }
];

const WHATSAPP_NUMBER = '2348149517851'; // Placeholder, user should change this

function App() {
  const handleEnquiry = (property) => {
    const encodedMsg = encodeURIComponent(property.whatsappMsg);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`, '_blank');
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="logo">
            <Home className="logo-icon" />
            <span>Veleon<span>EX</span> Estates</span>
          </div>
          <div className="nav-links">
            <a href="#properties">Properties</a>
            <a href="#about">About</a>
            <button className="contact-btn">
              <Phone size={18} />
              Contact Us
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <span className="badge">Premium Real Estate</span>
            <h1 className="gradient-text">Find Your Next Property — Fast & Easy</h1>
            <p>Browse available properties and make enquiries directly on WhatsApp. Your dream home is just one click away.</p>
            <div className="hero-actions">
              <a href="#properties" className="primary-btn">
                Browse Listings
                <ArrowRight size={20} />
              </a>
              <div className="stats">
                <div>
                  <strong>500+</strong>
                  <span>Properties</span>
                </div>
                <div>
                  <strong>10k+</strong>
                  <span>Happy Clients</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-image"
          >
            <div className="image-blob">
              <img src="/assets/property1.png" alt="Luxury Home" />
            </div>
            <div className="floating-card">
              <Star className="star-icon" fill="currentColor" />
              <div>
                <p>Top Rated</p>
                <span>Premium Quality</span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Listings Section */}
      <section id="properties" className="listings">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <p>Hand-picked premium listings for you</p>
          </div>
          
          <div className="property-grid">
            {PROPERTIES.map((property, index) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="property-card"
              >
                <div className="property-image">
                  <img src={property.image} alt={property.title} />
                  <span className="price">{property.price}</span>
                </div>
                <div className="property-info">
                  <h3>{property.title}</h3>
                  <div className="location">
                    <MapPin size={16} />
                    <span>{property.location}</span>
                  </div>
                  <div className="features">
                    {property.features.map((feature, i) => (
                      <span key={i} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleEnquiry(property)}
                    className="enquiry-btn"
                  >
                    <MessageCircle size={20} />
                    Make Enquiry
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust">
        <div className="container trust-grid">
          <div className="trust-item">
            <Shield className="trust-icon" />
            <h3>Verified Sellers</h3>
            <p>All listings undergo rigorous verification processes.</p>
          </div>
          <div className="trust-item">
            <Zap className="trust-icon" />
            <h3>Instant Enquiry</h3>
            <p>Connect with agents instantly via WhatsApp.</p>
          </div>
          <div className="trust-item">
            <Star className="trust-icon" />
            <h3>Premium Assets</h3>
            <p>Access to some of the most exclusive properties in Lagos.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2026 VeleonEX Estates. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
