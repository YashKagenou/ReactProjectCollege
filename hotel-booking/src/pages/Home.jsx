import { useEffect, useState } from "react";
import { getHotels } from "../services/api";
import HotelCard from "../components/HotelCard";

import "../styles/Home.css";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [sortPrice, setSortPrice] = useState("");
  const [sortRating, setSortRating] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await getHotels();

        setHotels(response.data.data);
      } catch (error) {
        console.error(error);
        setError("Failed to load hotels.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch = hotel.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLocation =
      location === "All" || hotel.location === location;

    return matchesSearch && matchesLocation;
  });

  const locations = [
    "All",
    ...new Set(hotels.map((hotel) => hotel.location)),
  ];

  const sortedHotels = [...filteredHotels];
  if (sortPrice === "low") {
    sortedHotels.sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
  }

  if (sortPrice === "high") {
    sortedHotels.sort(
      (a, b) => Number(b.price) - Number(a.price)
    );
  }

  if (sortRating === "high") {
    sortedHotels.sort(
      (a, b) => b.rating - a.rating
    );
  }

  if (sortRating === "low") {
    sortedHotels.sort(
      (a, b) => a.rating - b.rating
    );
  }

  // console.log(hotels[0]);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading hotels...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
  }


  return (
    <div className="home-container">
      <div className="home-title">
        <h1>Find Your Dream Hotel</h1>

        <p>
          Discover the best hotels at the best prices.
        </p>
      </div>

      <div className="filters">

        {/* Search */}
        <input
          type="text"
          placeholder="🔍Search hotels..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Location */}
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          {locations.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        {/* Price */}
        <select
          value={sortPrice}
          onChange={(e) => setSortPrice(e.target.value)}
        >
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        {/* Rating */}
        <select
          value={sortRating}
          onChange={(e) => setSortRating(e.target.value)}
        >
          <option value="">Sort by Rating</option>
          <option value="high">Highest Rated</option>
          <option value="low">Lowest Rated</option>
        </select>

      </div>

      <div className="hotel-grid">
        {sortedHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );


}
export default Home;
