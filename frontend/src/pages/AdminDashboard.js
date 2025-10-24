import { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("tours");
  const [tours, setTours] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
    location: "",
    maxGroupSize: "",
    image: "",
  });

  useEffect(() => {
    if (activeTab === "tours") {
      fetchTours();
    } else {
      fetchBookings();
    }
  }, [activeTab]);

  const fetchTours = async () => {
    try {
      const { data } = await axios.get("/api/tours");
      setTours(data);
    } catch (error) {
      console.error("Error fetching tours:", error);
    }
  };

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings");
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTour) {
        await axios.put(`/api/tours/${editingTour._id}`, formData);
      } else {
        await axios.post("/api/tours", formData);
      }
      setShowForm(false);
      setEditingTour(null);
      setFormData({
        title: "",
        description: "",
        price: "",
        duration: "",
        location: "",
        maxGroupSize: "",
        image: "",
      });
      fetchTours();
    } catch (error) {
      alert("Failed to save tour");
    }
  };

  const handleEdit = (tour) => {
    setEditingTour(tour);
    setFormData({
      title: tour.title,
      description: tour.description,
      price: tour.price,
      duration: tour.duration,
      location: tour.location,
      maxGroupSize: tour.maxGroupSize,
      image: tour.image,
    });
    setShowForm(true);
  };

  const handleDelete = async (tourId) => {
    if (!window.confirm("Are you sure you want to delete this tour?")) {
      return;
    }
    try {
      await axios.delete(`/api/tours/${tourId}`);
      fetchTours();
    } catch (error) {
      alert("Failed to delete tour");
    }
  };

  const handleStatusChange = async (bookingId, status) => {
    try {
      await axios.put(`/api/bookings/${bookingId}`, { status });
      fetchBookings();
    } catch (error) {
      alert("Failed to update booking status");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>

      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab("tours")}
          style={{
            ...styles.tab,
            ...(activeTab === "tours" ? styles.activeTab : {}),
          }}
        >
          Manage Tours
        </button>
        <button
          onClick={() => setActiveTab("bookings")}
          style={{
            ...styles.tab,
            ...(activeTab === "bookings" ? styles.activeTab : {}),
          }}
        >
          View Bookings
        </button>
      </div>

      {activeTab === "tours" && (
        <div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingTour(null);
              setFormData({
                title: "",
                description: "",
                price: "",
                duration: "",
                location: "",
                maxGroupSize: "",
                image: "",
              });
            }}
            style={styles.addButton}
          >
            {showForm ? "Cancel" : "Add New Tour"}
          </button>

          {showForm && (
            <form onSubmit={handleSubmit} style={styles.form}>
              <h3>{editingTour ? "Edit Tour" : "Create New Tour"}</h3>
              <input
                name="title"
                placeholder="Tour Title"
                value={formData.title}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleInputChange}
                style={{ ...styles.input, minHeight: "100px" }}
                required
              />
              <input
                name="price"
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
              <input
                name="duration"
                placeholder="Duration (e.g., 3 days)"
                value={formData.duration}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
              <input
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
              <input
                name="maxGroupSize"
                type="number"
                placeholder="Max Group Size"
                value={formData.maxGroupSize}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
              <input
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleInputChange}
                style={styles.input}
              />
              <button type="submit" style={styles.submitButton}>
                {editingTour ? "Update Tour" : "Create Tour"}
              </button>
            </form>
          )}

          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Title</th>
                  <th style={styles.th}>Location</th>
                  <th style={styles.th}>Price</th>
                  <th style={styles.th}>Duration</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tours.map((tour) => (
                  <tr key={tour._id}>
                    <td style={styles.td}>{tour.title}</td>
                    <td style={styles.td}>{tour.location}</td>
                    <td style={styles.td}>${tour.price}</td>
                    <td style={styles.td}>{tour.duration}</td>
                    <td style={styles.td}>
                      <button
                        onClick={() => handleEdit(tour)}
                        style={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(tour._id)}
                        style={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "bookings" && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Tour</th>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Guests</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td style={styles.td}>{booking.tour.title}</td>
                  <td style={styles.td}>{booking.user.name}</td>
                  <td style={styles.td}>
                    {new Date(booking.bookingDate).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>{booking.numberOfGuests}</td>
                  <td style={styles.td}>${booking.totalPrice}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.status,
                        backgroundColor:
                          booking.status === "confirmed"
                            ? "#27ae60"
                            : booking.status === "pending"
                              ? "#f39c12"
                              : "#e74c3c",
                      }}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(booking._id, e.target.value)
                      }
                      style={styles.select}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
  tabs: {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
  },
  tab: {
    padding: "0.75rem 1.5rem",
    border: "none",
    backgroundColor: "#ecf0f1",
    cursor: "pointer",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  activeTab: {
    backgroundColor: "#3498db",
    color: "white",
  },
  addButton: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "0.75rem 1.5rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
    marginBottom: "1rem",
  },
  form: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem",
    border: "1px solid #bdc3c7",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  submitButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "0.75rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  tableContainer: {
    overflowX: "auto",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    backgroundColor: "#34495e",
    color: "white",
    padding: "1rem",
    textAlign: "left",
  },
  td: {
    padding: "1rem",
    borderBottom: "1px solid #ecf0f1",
  },
  editButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "0.5rem",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    cursor: "pointer",
  },
  status: {
    color: "white",
    padding: "0.25rem 0.75rem",
    borderRadius: "4px",
    fontSize: "0.85rem",
  },
  select: {
    padding: "0.5rem",
    border: "1px solid #bdc3c7",
    borderRadius: "4px",
    fontSize: "0.9rem",
  },
};

export default AdminDashboard;
