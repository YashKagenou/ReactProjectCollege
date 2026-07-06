import { Link } from "react-router-dom";
import "../styles/HotelCard.css";
function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        width="300"
      />

      <h2>{hotel.name}</h2>

      <p><strong>Location:</strong> {hotel.location}</p>

      <p><strong>Rating:</strong> ⭐ {hotel.rating}</p>

      <p><strong>Price:</strong> ₹ {hotel.price}</p>

      <p className="description">
        {hotel.description}
      </p>

      <Link to={`/hotel/${hotel.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default HotelCard;