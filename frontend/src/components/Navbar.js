import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <i className="fas fa-map-marked-alt"></i>
          <span>TourBooking</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>

          {user ? (
            <>
              <Link to="/my-bookings" className="navbar-link">
                <i className="fas fa-calendar-check"></i>
                <span>My Bookings</span>
              </Link>
              {user.role === "admin" && (
                <Link to="/admin" className="navbar-link">
                  <i className="fas fa-cog"></i>
                  <span>Admin</span>
                </Link>
              )}
              <div className="navbar-user">
                <i className="fas fa-user-circle"></i>
                <span>Hello, {user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-danger btn-sm">
                <i className="fas fa-sign-out-alt"></i>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                <i className="fas fa-sign-in-alt"></i>
                <span>Login</span>
              </Link>
              <Link to="/signup" className="btn btn-success btn-sm">
                <i className="fas fa-user-plus"></i>
                <span>Sign Up</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
