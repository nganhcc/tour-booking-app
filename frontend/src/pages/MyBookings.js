import { useState, useEffect } from "react";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/my-bookings");
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      await axios.delete(`/api/bookings/${bookingId}`);
      setBookings(bookings.filter((b) => b._id !== bookingId));
    } catch (error) {
      alert("Failed to cancel booking");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "#27ae60";
      case "pending":
        return "#f39c12";
      case "cancelled":
        return "#e74c3c";
      default:
        return "#7f8c8d";
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading bookings...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Bookings</h1>

      {bookings.length === 0 ? (
        <p style={styles.noBookings}>You don't have any bookings yet</p>
      ) : (
        <div style={styles.grid}>
          {bookings.map((booking) => (
            <div key={booking._id} style={styles.card}>
              <img
                src={booking.tour.image}
                alt={booking.tour.title}
                style={styles.image}
              />
              <div style={styles.content}>
                <h3 style={styles.tourTitle}>{booking.tour.title}</h3>
                <p style={styles.location}>📍 {booking.tour.location}</p>
                <p style={styles.detail}>
                  ⏱️ Duration: {booking.tour.duration}
                </p>
                <p style={styles.detail}>
                  📅 Date: {new Date(booking.bookingDate).toLocaleDateString()}
                </p>
                <p style={styles.detail}>👥 Guests: {booking.numberOfGuests}</p>
                <p style={styles.detail}>💰 Total: ${booking.totalPrice}</p>

                <div style={styles.footer}>
                  <span
                    style={{
                      ...styles.status,
                      backgroundColor: getStatusColor(booking.status),
                    }}
                  >
                    {booking.status.toUpperCase()}
                  </span>

                  {booking.status !== "cancelled" && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      style={styles.cancelButton}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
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
  title: {
    fontSize: "2.5rem",
    marginBottom: "2rem",
    color: "#2c3e50",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
    gap: "2rem",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "1.5rem",
  },
  tourTitle: {
    fontSize: "1.25rem",
    marginBottom: "0.5rem",
    color: "#2c3e50",
  },
  location: {
    color: "#7f8c8d",
    marginBottom: "0.5rem",
  },
  detail: {
    color: "#34495e",
    marginBottom: "0.25rem",
  },
  footer: {
    marginTop: "1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  status: {
    color: "white",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    fontSize: "0.85rem",
    fontWeight: "bold",
  },
  cancelButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.25rem",
    color: "#7f8c8d",
  },
  noBookings: {
    textAlign: "center",
    color: "#7f8c8d",
    fontSize: "1.1rem",
    marginTop: "3rem",
  },
};

export default MyBookings;
