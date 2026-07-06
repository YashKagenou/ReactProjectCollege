import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getHotel } from "../services/api";

import "../styles/HotelDetails.css";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
  async function fetchHotel() {
    try {
      const response = await getHotel(id);

      console.log(response.data);

      setHotel(response.data.data);
    } catch (error) {
      console.error(error);
    }
  }

  fetchHotel();
}, [id]);

  if (!hotel) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="details-container">

    <Link to="/" className="back-btn">
      <button>⬅ Back to Hotels</button>
    </Link>

    <img
      src={hotel.thumbnail}
      alt={hotel.name}
      className="main-image"
    />

    <div className="hotel-info">

      <h1>{hotel.name}</h1>

      <p><strong>📍 Location:</strong> {hotel.location}</p>

      <p><strong>⭐ Rating:</strong> {hotel.rating}</p>

      <p><strong>💰 Price:</strong> ₹{hotel.price} / night</p>

      <p>{hotel.description}</p>

    </div>

    <h2 className="gallery-title">
      Hotel Gallery
    </h2>

    <div className="photo-grid">
      {hotel.photos.map((photo, index) => (
        <img
          key={index}
          src={photo}
          alt={`Hotel ${index + 1}`}
        />
      ))}
    </div>

  </div>
);
}

export default HotelDetails;