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
    return <div style={styles.loading}>Loading tours...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Discover Amazing Tours</h1>
        <p style={styles.heroSubtitle}>
          Explore the world with our curated selection of tours
        </p>
      </div>

      <div style={styles.content}>
        <h2 style={styles.sectionTitle}>Available Tours</h2>

        {tours.length === 0 ? (
          <p style={styles.noTours}>No tours available at the moment</p>
        ) : (
          <div style={styles.grid}>
            {tours.map((tour) => (
              <TourCard key={tour._id} tour={tour} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "calc(100vh - 70px)",
  },
  hero: {
    backgroundColor: "#3498db",
    color: "white",
    padding: "4rem 2rem",
    textAlign: "center",
  },
  heroTitle: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  heroSubtitle: {
    fontSize: "1.25rem",
    opacity: 0.9,
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "3rem 20px",
  },
  sectionTitle: {
    fontSize: "2rem",
    marginBottom: "2rem",
    color: "#2c3e50",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "2rem",
  },
  loading: {
    textAlign: "center",
    padding: "3rem",
    fontSize: "1.25rem",
    color: "#7f8c8d",
  },
  noTours: {
    textAlign: "center",
    color: "#7f8c8d",
    fontSize: "1.1rem",
  },
};

export default Home;
