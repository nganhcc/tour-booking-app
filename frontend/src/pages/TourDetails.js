import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const TourDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingDate, setBookingDate] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchTour();
  }, [id]);

  const fetchTour = async () => {
    try {
      const { data } = await axios.get(`/api/tours/${id}`);
      setTour(data);
    } catch (error) {
      console.error("Error fetching tour:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    setBooking(true);
    setMessage("");

    try {
      await axios.post("/api/bookings", {
        tourId: tour._id,
        bookingDate,
        numberOfGuests,
      });
      setMessage("Booking successful!");
      setTimeout(() => navigate("/my-bookings"), 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading tour details...</p>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="error-container">
        <i className="fas fa-exclamation-triangle"></i>
        <h3>Tour not found</h3>
        <p>The tour you're looking for doesn't exist.</p>
        <button onClick={() => navigate("/")} className="btn btn-primary">
          <i className="fas fa-home"></i>
          <span>Back to Home</span>
        </button>
      </div>
    );
  }

  const totalPrice = tour.price * numberOfGuests;

  return (
    <div className="tour-details-container">
      {/* Hero Section */}
      <section className="tour-hero">
        <div className="tour-hero-image">
          <img src={tour.image} alt={tour.title} />
          <div className="tour-hero-overlay">
            <div className="tour-hero-content">
              <h1 className="tour-hero-title">{tour.title}</h1>
              <div className="tour-hero-meta">
                <div className="tour-meta-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{tour.location}</span>
                </div>
                <div className="tour-meta-item">
                  <i className="fas fa-clock"></i>
                  <span>{tour.duration}</span>
                </div>
                <div className="tour-meta-item">
                  <i className="fas fa-users"></i>
                  <span>Max {tour.maxGroupSize} people</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="tour-content">
        <div className="container">
          <div className="tour-layout">
            {/* Tour Information */}
            <div className="tour-info-section">
              <div className="tour-description">
                <h2 className="section-title">
                  <i className="fas fa-info-circle"></i>
                  About This Tour
                </h2>
                <p className="tour-description-text">{tour.description}</p>
              </div>

              <div className="tour-highlights">
                <h3 className="highlights-title">
                  <i className="fas fa-star"></i>
                  Tour Highlights
                </h3>
                <div className="highlights-grid">
                  <div className="highlight-item">
                    <i className="fas fa-camera"></i>
                    <span>Photo Opportunities</span>
                  </div>
                  <div className="highlight-item">
                    <i className="fas fa-utensils"></i>
                    <span>Local Cuisine</span>
                  </div>
                  <div className="highlight-item">
                    <i className="fas fa-map"></i>
                    <span>Expert Guide</span>
                  </div>
                  <div className="highlight-item">
                    <i className="fas fa-shield-alt"></i>
                    <span>Safety First</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Section */}
            <div className="booking-section">
              <div className="booking-card">
                <div className="booking-header">
                  <h3 className="booking-title">
                    <i className="fas fa-calendar-check"></i>
                    Book This Tour
                  </h3>
                  <div className="booking-price">
                    <span className="price-label">From</span>
                    <span className="price-amount">${tour.price}</span>
                    <span className="price-unit">per person</span>
                  </div>
                </div>

                {message && (
                  <div className={`booking-message ${message.includes("successful") ? "success" : "error"}`}>
                    <i className={`fas ${message.includes("successful") ? "fa-check-circle" : "fa-exclamation-triangle"}`}></i>
                    <span>{message}</span>
                  </div>
                )}

                <form onSubmit={handleBooking} className="booking-form">
                  <div className="form-group">
                    <label className="form-label">
                      <i className="fas fa-calendar"></i>
                      Select Date
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <i className="fas fa-users"></i>
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      value={numberOfGuests}
                      onChange={(e) => setNumberOfGuests(parseInt(e.target.value))}
                      min="1"
                      max={tour.maxGroupSize}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="price-summary">
                    <div className="price-breakdown">
                      <div className="price-line">
                        <span>${tour.price} × {numberOfGuests} person{numberOfGuests > 1 ? 's' : ''}</span>
                        <span>${tour.price * numberOfGuests}</span>
                      </div>
                      <div className="price-line total">
                        <span>Total Price</span>
                        <span className="total-amount">${totalPrice}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-success booking-button" 
                    disabled={booking}
                  >
                    {booking ? (
                      <>
                        <div className="spinner-small"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-credit-card"></i>
                        <span>Book Now</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default TourDetails;
