import { useNavigate } from "react-router-dom";

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <div style={styles.card}>
      <img src={tour.image} alt={tour.title} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{tour.title}</h3>
        <p style={styles.location}>📍 {tour.location}</p>
        <p style={styles.duration}>⏱️ {tour.duration}</p>
        <p style={styles.description}>
          {tour.description.substring(0, 100)}...
        </p>
        <div style={styles.footer}>
          <span style={styles.price}>${tour.price}/person</span>
          <button
            onClick={() => navigate(`/tours/${tour._id}`)}
            style={styles.button}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
    cursor: "pointer",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  content: {
    padding: "1.5rem",
  },
  title: {
    fontSize: "1.25rem",
    marginBottom: "0.5rem",
    color: "#2c3e50",
  },
  location: {
    color: "#7f8c8d",
    fontSize: "0.9rem",
    marginBottom: "0.25rem",
  },
  duration: {
    color: "#7f8c8d",
    fontSize: "0.9rem",
    marginBottom: "0.75rem",
  },
  description: {
    color: "#34495e",
    lineHeight: "1.5",
    marginBottom: "1rem",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: "1.25rem",
    fontWeight: "bold",
    color: "#27ae60",
  },
  button: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
};

export default TourCard;
