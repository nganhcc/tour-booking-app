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
    return <div style={styles.loading}>Loading tour details...</div>;
  }

  if (!tour) {
    return <div style={styles.loading}>Tour not found</div>;
  }

  const totalPrice = tour.price * numberOfGuests;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <img src={tour.image} alt={tour.title} style={styles.image} />

        <div style={styles.details}>
          <h1 style={styles.title}>{tour.title}</h1>
          <p style={styles.location}>📍 {tour.location}</p>
          <p style={styles.duration}>⏱️ {tour.duration}</p>
          <p style={styles.description}>{tour.description}</p>

          <div style={styles.info}>
            <div style={styles.infoItem}>
              <strong>Price:</strong> ${tour.price} per person
            </div>
            <div style={styles.infoItem}>
              <strong>Max Group Size:</strong> {tour.maxGroupSize} people
            </div>
          </div>
        </div>
      </div>

      <div style={styles.bookingSection}>
        <h2 style={styles.bookingTitle}>Book This Tour</h2>

        {message && (
          <div
            style={{
              ...styles.message,
              backgroundColor: message.includes("successful")
                ? "#27ae60"
                : "#e74c3c",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleBooking} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Select Date</label>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Number of Guests</label>
            <input
              type="number"
              value={numberOfGuests}
              onChange={(e) => setNumberOfGuests(parseInt(e.target.value))}
              min="1"
              max={tour.maxGroupSize}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.priceInfo}>
            <span>Total Price:</span>
            <span style={styles.totalPrice}>${totalPrice}</span>
          </div>

          <button type="submit" style={styles.button} disabled={booking}>
            {booking ? "Booking..." : "Book Now"}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem 20px",
    minHeight: "calc(100vh - 70px)",
  },
  content: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "2rem",
    marginBottom: "3rem",
  },
  image: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  title: {
    fontSize: "2rem",
    color: "#2c3e50",
  },
  location: {
    fontSize: "1.1rem",
    color: "#7f8c8d",
  },
  duration: {
    fontSize: "1.1rem",
    color: "#7f8c8d",
  },
  description: {
    lineHeight: "1.6",
    color: "#34495e",
  },
  info: {
    marginTop: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  infoItem: {
    fontSize: "1.1rem",
    color: "#2c3e50",
  },
  bookingSection: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    margin: "0 auto",
  },
  bookingTitle: {
    marginBottom: "1.5rem",
    color: "#2c3e50",
  },
  message: {
    color: "white",
    padding: "0.75rem",
    borderRadius: "4px",
    marginBottom: "1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  label: {
    fontWeight: "500",
    color: "#2c3e50",
  },
  input: {
    padding: "0.75rem",
    border: "1px solid #bdc3c7",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  priceInfo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "#ecf0f1",
    borderRadius: "4px",
    fontSize: "1.1rem",
  },
  totalPrice: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "#27ae60",
  },
  button: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "1rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "500",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.25rem",
    color: "#7f8c8d",
  },
};

export default TourDetails;
