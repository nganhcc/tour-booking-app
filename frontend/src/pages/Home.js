import { useState, useEffect } from "react";
import axios from "axios";
import TourCard from "../components/TourCard";

const Home = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const { data } = await axios.get("/api/tours");
      setTours(data);
    } catch (error) {
      console.error("Error fetching tours:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading amazing tours...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title animate-fadeInUp">
            <i className="fas fa-globe-americas"></i>
            Discover Amazing Tours
          </h1>
          <p className="hero-subtitle animate-fadeInUp">
            Embark on unforgettable adventures and create memories that last a lifetime
          </p>
          <div className="hero-stats animate-fadeInUp">
            <div className="stat-item">
              <i className="fas fa-map-marked-alt"></i>
              <span className="stat-number">50+</span>
              <span className="stat-label">Destinations</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-users"></i>
              <span className="stat-number">1000+</span>
              <span className="stat-label">Happy Travelers</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-star"></i>
              <span className="stat-number">4.9</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="floating-element element-1"></div>
          <div className="floating-element element-2"></div>
          <div className="floating-element element-3"></div>
        </div>
      </section>

      {/* Tours Section */}
      <section className="tours-section">
        <div className="container">
          <div className="section-header animate-fadeInUp">
            <h2 className="section-title">
              <i className="fas fa-compass"></i>
              Available Tours
            </h2>
            <p className="section-subtitle">
              Choose from our carefully curated selection of amazing tours
            </p>
          </div>

          {tours.length === 0 ? (
            <div className="no-tours animate-fadeInUp">
              <i className="fas fa-search"></i>
              <h3>No tours available at the moment</h3>
              <p>Check back soon for new adventures!</p>
            </div>
          ) : (
            <div className="tours-grid">
              {tours.map((tour, index) => (
                <div 
                  key={tour._id} 
                  className="tour-card-wrapper animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <TourCard tour={tour} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card animate-fadeInUp">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safe & Secure</h3>
              <p>Your safety is our top priority with certified guides and secure bookings</p>
            </div>
            <div className="feature-card animate-fadeInUp">
              <div className="feature-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support to help you with any questions</p>
            </div>
            <div className="feature-card animate-fadeInUp">
              <div className="feature-icon">
                <i className="fas fa-money-bill-wave"></i>
              </div>
              <h3>Best Prices</h3>
              <p>Competitive pricing with no hidden fees or surprise charges</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


export default Home;
