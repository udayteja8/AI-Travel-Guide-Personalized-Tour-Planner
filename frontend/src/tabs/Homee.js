import React from "react";
import Navbar from "./Navbar.js";
import maldives from "../assets/maldivs.jpg";
import taj from "../assets/taj.jpg";
import pangong from "../assets/pangong.jpg";
import eiffel from "../assets/eiffel.jpg";
import greatwall from "../assets/greatwall.jpg";
import santorini from "../assets/santorini.jpg";
import sydney from "../assets/sydney.jpg";
import machu from "../assets/machu.jpg";
import borabora from "../assets/borabora.jpg";

import { FaCompass, FaCloudSun, FaMapMarkerAlt, FaStar, FaArrowRight, FaHeart, FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Home() {
  return (
    <div className="home-page">
      

      {/* Hero Section */}
      <section
        className="hero-section d-flex justify-content-center align-items-center text-center"
        style={{
          height: "calc(100vh - 60px)",
          marginTop: "-60px",           
          backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${maldives})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          position: "relative",
          color: "white",
        }}
      >
        <div className="hero-content" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-badge mb-3">
            
          </div>
          <h1 className="display-3 fw-bold text-shadow mb-4 animate-fade-in">
            Discover Your Perfect <span className="text-warning">Journey</span>
          </h1>
          <p className="hero-subtitle lead mb-4 text-shadow fs-5">
            Personalized itineraries, hidden gems, and unforgettable experiences crafted by AI 🌍✈️
          </p>
          <div className="hero-buttons">
            <a href="/itinerary" className="btn btn-primary btn-lg px-4 py-3 me-3 shadow">
              Start Planning <FaArrowRight className="ms-2" />
            </a>
            <a href="#destinations" className="btn btn-outline-light btn-lg px-4 py-3 shadow">
              Explore Destinations
            </a>
          </div>
          <div className="hero-stats mt-5 pt-4">
            <div className="row justify-content-center">
              <div className="col-auto text-center mx-4">
                <h3 className="fw-bold text-warning">50K+</h3>
                <small>Trips Planned</small>
              </div>
              <div className="col-auto text-center mx-4">
                <h3 className="fw-bold text-warning">120+</h3>
                <small>Countries</small>
              </div>
              <div className="col-auto text-center mx-4">
                <h3 className="fw-bold text-warning">98%</h3>
                <small>Happy Travelers</small>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="arrow"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5 my-5">
        <div className="text-center mb-5">
          <span className="badge bg-light text-primary mb-3 px-3 py-2">WHY CHOOSE US</span>
          <h2 className="fw-bold display-5 mb-3">Smart Travel Features</h2>
          <p className="text-muted lead">Experience the future of travel planning with our AI-powered platform</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card feature-card h-100 text-center border-0 shadow-lg hover-lift">
              <div className="card-body p-4">
                <div className="feature-icon mb-3">
                  <FaCompass className="text-primary fs-1" />
                </div>
                <h5 className="card-title fw-bold">Personalized Itineraries</h5>
                <p className="card-text text-muted">
                  Our AI learns your preferences and crafts perfect day-by-day travel plans tailored just for you.
                </p>
                <div className="feature-highlights">
                  <span className="badge bg-light text-dark m-1">Adventure</span>
                  <span className="badge bg-light text-dark m-1">Relaxation</span>
                  <span className="badge bg-light text-dark m-1">Culture</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card feature-card h-100 text-center border-0 shadow-lg hover-lift">
              <div className="card-body p-4">
                <div className="feature-icon mb-3">
                  <FaCloudSun className="text-success fs-1" />
                </div>
                <h5 className="card-title fw-bold">Live Weather Insights</h5>
                <p className="card-text text-muted">
                  Real-time weather updates and smart forecasts to ensure perfect timing for your activities.
                </p>
                <div className="weather-preview mt-3">
                  <div className="d-flex justify-content-around">
                    <div className="text-center">
                      <FaCloudSun className="text-warning fs-4" />
                      <small className="d-block">25°C</small>
                    </div>
                    <div className="text-center">
                      <FaCloudSun className="text-info fs-4" />
                      <small className="d-block">22°C</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card feature-card h-100 text-center border-0 shadow-lg hover-lift">
              <div className="card-body p-4">
                <div className="feature-icon mb-3">
                  <FaMapMarkerAlt className="text-danger fs-1" />
                </div>
                <h5 className="card-title fw-bold">Curated Destinations</h5>
                <p className="card-text text-muted">
                  Discover hidden gems and popular spots with AI-recommended destinations and local insights.
                </p>
                <div className="destination-tags mt-3">
                  <span className="badge bg-primary m-1">Beaches</span>
                  <span className="badge bg-success m-1">Mountains</span>
                  <span className="badge bg-warning m-1">Cities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Suggested Trips Section */}
      <section id="destinations" className="py-5 my-5 bg-light">
  <div className="container">
    <div className="text-center mb-5">
      <span className="badge bg-primary mb-3 px-3 py-2">POPULAR DESTINATIONS</span>
      <h2 className="fw-bold display-5 mb-3">Explore Suggested Trips</h2>
      <p className="text-muted lead">Handpicked destinations with AI-optimized itineraries</p>
    </div>
    <div className="row g-4">
      {/* Taj Mahal */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={taj} className="card-img-top destination-image" alt="Taj Mahal" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.8
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Taj Mahal, India</h5>
            <p className="card-text text-muted mb-3">
              Experience India's iconic symbol of love and Mughal architecture in this breathtaking journey.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.9,999</span>
              <span className="text-muted">5 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Maldives */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={maldives} className="card-img-top destination-image" alt="Maldives" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.9
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Maldives Paradise</h5>
            <p className="card-text text-muted mb-3">
              Luxury overwater bungalows and pristine beaches in this tropical paradise getaway.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.29,999</span>
              <span className="text-muted">7 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Pangong Lake */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={pangong} className="card-img-top destination-image" alt="Pangong Lake" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.7
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Pangong Lake, Ladakh</h5>
            <p className="card-text text-muted mb-3">
              High-altitude adventure with stunning blue waters and Himalayan landscapes.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.12,999</span>
              <span className="text-muted">6 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Eiffel Tower */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={eiffel} className="card-img-top destination-image" alt="Eiffel Tower" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.9
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Eiffel Tower, Paris</h5>
            <p className="card-text text-muted mb-3">
              Iconic Parisian landmark with breathtaking city views and romantic vibes.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.19,999</span>
              <span className="text-muted">4 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Great Wall of China */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={greatwall} className="card-img-top destination-image" alt="Great Wall" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.8
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Great Wall, China</h5>
            <p className="card-text text-muted mb-3">
              Ancient wonder spanning thousands of miles with awe-inspiring history.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.21,999</span>
              <span className="text-muted">6 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Santorini, Greece */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={santorini} className="card-img-top destination-image" alt="Santorini" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.7
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Santorini, Greece</h5>
            <p className="card-text text-muted mb-3">
              Whitewashed buildings and blue domes overlooking the stunning Aegean Sea.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.29,999</span>
              <span className="text-muted">5 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Sydney Opera House */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={sydney} className="card-img-top destination-image" alt="Sydney Opera House" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.8
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Sydney Opera House, Australia</h5>
            <p className="card-text text-muted mb-3">
              Explore the iconic architectural masterpiece by the harbor with stunning views.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.17,999</span>
              <span className="text-muted">6 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Machu Picchu, Peru */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={machu} className="card-img-top destination-image" alt="Machu Picchu" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.9
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Machu Picchu, Peru</h5>
            <p className="card-text text-muted mb-3">
              Explore the ancient Incan city high in the Andes Mountains, a bucket-list adventure.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.30,999</span>
              <span className="text-muted">7 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Bora Bora, French Polynesia */}
      <div className="col-md-4">
        <div className="card destination-card h-100 shadow border-0 overflow-hidden">
          <div className="position-relative">
            <img src={borabora} className="card-img-top destination-image" alt="Bora Bora" />
            <div className="destination-overlay">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                <FaStar className="me-1" /> 4.9
              </span>
            </div>
          </div>
          <div className="card-body p-4">
            <h5 className="card-title fw-bold">Bora Bora, French Polynesia</h5>
            <p className="card-text text-muted mb-3">
              Crystal-clear turquoise waters, luxury resorts, and overwater bungalows.
            </p>
            <div className="destination-meta d-flex justify-content-between align-items-center">
              <span className="text-primary fw-bold">Rs.49,999</span>
              <span className="text-muted">6 days</span>
            </div>
            <a href="/itinerary" className="btn btn-primary w-100 mt-3">
              Plan This Trip <FaArrowRight className="ms-2" />
            </a>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* Testimonials Section */}
      <section className="py-5 my-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-light text-primary mb-3 px-3 py-2">TRAVELER STORIES</span>
            <h2 className="fw-bold display-5 mb-3">What Travelers Say</h2>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card testimonial-card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="stars mb-3">
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                  </div>
                  <p className="card-text fst-italic mb-4">
                    "The AI itinerary saved me hours of planning! Discovered hidden spots I'd never find on my own."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <div className="avatar-placeholder bg-primary rounded-circle text-white d-flex align-items-center justify-content-center"
                          style={{width: '40px', height: '40px'}}>
                        SJ
                      </div>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0 fw-bold">Sarah Johnson</h6>
                      <small className="text-muted">Bali Explorer</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card testimonial-card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="stars mb-3">
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                  </div>
                  <p className="card-text fst-italic mb-4">
                    "Weather predictions were spot-on! Perfect timing for all our outdoor activities in Japan."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <div className="avatar-placeholder bg-success rounded-circle text-white d-flex align-items-center justify-content-center"
                          style={{width: '40px', height: '40px'}}>
                        MK
                      </div>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0 fw-bold">Mike Chen</h6>
                      <small className="text-muted">Tokyo Adventure</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card testimonial-card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="stars mb-3">
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                    <FaStar className="text-warning" />
                  </div>
                  <p className="card-text fst-italic mb-4">
                    "Personalized recommendations made our family vacation stress-free and unforgettable!"
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <div className="avatar-placeholder bg-info rounded-circle text-white d-flex align-items-center justify-content-center"
                          style={{width: '40px', height: '40px'}}>
                        RD
                      </div>
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0 fw-bold">Rahul Desai</h6>
                      <small className="text-muted">Family Trip to Europe</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-lightgray text-white pt-5 pb-4">
        <div className="container">
          <div className="row g-4">
            {/* Company Info */}
            <div className="col-lg-4 col-md-6 mb-4">
              <h5 className="fw-bold mb-3">
                <span className="text-warning">Globe</span>Trek
              </h5>
              <p className="text-light mb-4">
                Your AI-powered travel companion that transforms how you discover, plan, 
                and experience the world's most amazing destinations.
              </p>
              <div className="social-links">
                <a href="#" className="text-white me-3">
                  <FaFacebook className="fs-5" />
                </a>
                <a href="#" className="text-white me-3">
                  <FaTwitter className="fs-5" />
                </a>
                <a href="#" className="text-white me-3">
                  <FaInstagram className="fs-5" />
                </a>
                <a href="#" className="text-white">
                  <FaLinkedin className="fs-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="/" className="text-light text-decoration-none">Home</a>
                </li>
                <li className="mb-2">
                  <a href="/itinerary" className="text-light text-decoration-none">Itinerary Builder</a>
                </li>
                <li className="mb-2">
                  <a href="/suggested" className="text-light text-decoration-none">Suggested Trips</a>
                </li>
                <li className="mb-2">
                  <a href="/about" className="text-light text-decoration-none">About Us</a>
                </li>
                <li className="mb-2">
                  <a href="/contact" className="text-light text-decoration-none">Contact</a>
                </li>
              </ul>
            </div>

            {/* Features */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h6 className="fw-bold mb-3">Features</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <span className="text-light">AI Itinerary Planning</span>
                </li>
                <li className="mb-2">
                  <span className="text-light">Weather Insights</span>
                </li>
                <li className="mb-2">
                  <span className="text-light">Destination Discovery</span>
                </li>
                <li className="mb-2">
                  <span className="text-light">Personalized Suggestions</span>
                </li>
                <li className="mb-2">
                  <span className="text-light">Travel Analytics</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h6 className="fw-bold mb-3">Contact Info</h6>
              <ul className="list-unstyled text-light">
                <li className="mb-2">
                  <i className="bi bi-envelope me-2 text-warning"></i>
                  support@GlobeTrek.com
                </li>
                <li className="mb-2">
                  <i className="bi bi-telephone me-2 text-warning"></i>
                  +1 (555) 123-4567
                </li>
                <li className="mb-2">
                  <i className="bi bi-geo-alt me-2 text-warning"></i>
                  123 Travel Street, Adventure City
                </li>
              </ul>
              
              
            </div>
          </div>

          {/* Copyright */}
          <div className="row pt-4 border-top border-secondary">
            <div className="col-md-6 text-center text-md-start">
              <p className="mb-0 text-light">
                &copy; 2025 GlobeTrek. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="mb-0 text-light">
                Made with <FaHeart className="text-danger" /> for travelers
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hero-section {
          background-attachment: fixed;
        }
        .bg-lightgray {
  background-color: #333 !important; /* light gray */
}

        
        .destination-image {
          height: 250px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .destination-card:hover .destination-image {
          transform: scale(1.05);
        }
        
        .hover-lift {
          transition: all 0.3s ease;
        }
        
        .hover-lift:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
        }
        
        .feature-icon {
          transition: transform 0.3s ease;
        }
        
        .feature-card:hover .feature-icon {
          transform: scale(1.1);
        }
        
        .bg-gradient-primary {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
        }
        
        .text-shadow {
          text-shadow: 2px 2px 8px rgba(0,0,0,0.7);
        }
        
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }
        
        .mouse {
          width: 24px;
          height: 40px;
          border: 2px solid white;
          border-radius: 12px;
          position: relative;
        }
        
        .wheel {
          width: 4px;
          height: 8px;
          background: white;
          border-radius: 2px;
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          animation: scroll 1.5s infinite;
        }
        
        @keyframes scroll {
          0% { transform: translateX(-50%) translateY(0); opacity: 1; }
          100% { transform: translateX(-50%) translateY(16px); opacity: 0; }
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-in;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .avatar-placeholder {
          font-size: 14px;
          font-weight: bold;
        }
        
        .social-links a {
          transition: color 0.3s ease;
        }
        
        .social-links a:hover {
          color: #ffc107 !important;
        }
        
        footer a:hover {
          color: #ffc107 !important;
        }
      `}</style>
    </div>
  );
}