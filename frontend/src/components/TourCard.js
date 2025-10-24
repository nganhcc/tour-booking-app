import { useNavigate } from "react-router-dom";

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <div className="tour-card">
      <div className="tour-card-image-container">
        <img src={tour.image} alt={tour.title} className="tour-card-image" />
        <div className="tour-card-overlay">
          <div className="tour-card-price">
            <span className="price-currency">$</span>
            <span className="price-amount">{tour.price}</span>
            <span className="price-unit">/person</span>
          </div>
        </div>
        <div className="tour-card-badge">
          <i className="fas fa-star"></i>
          <span>Popular</span>
        </div>
      </div>
      
      <div className="tour-card-content">
        <h3 className="tour-card-title">{tour.title}</h3>
        
        <div className="tour-card-meta">
          <div className="tour-meta-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>{tour.location}</span>
          </div>
          <div className="tour-meta-item">
            <i className="fas fa-clock"></i>
            <span>{tour.duration}</span>
          </div>
        </div>
        
        <p className="tour-card-description">
          {tour.description.substring(0, 120)}...
        </p>
        
        <div className="tour-card-footer">
          <div className="tour-card-info">
            <div className="tour-info-item">
              <i className="fas fa-users"></i>
              <span>Max {tour.maxGroupSize} people</span>
            </div>
          </div>
          
          <button
            onClick={() => navigate(`/tours/${tour._id}`)}
            className="btn btn-primary tour-card-button"
          >
            <i className="fas fa-eye"></i>
            <span>View Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};


export default TourCard;
