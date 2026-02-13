import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");

  const navigate = useNavigate();
  const API_KEY = "eaad1062";

  // Load some movies when page loads
  useEffect(() => {
    fetchMovies("batman"); // default movies
  }, []);

  const fetchMovies = (movieName) => {
    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      });
  };

  const handleSearch = () => {
    if (search.trim() !== "") {
      fetchMovies(search);
    }
  };

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">🎬 Movie Booking</h1>

      <div className="dashboard-filters">
        <input
          type="text"
          placeholder="Search Movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="All">All Cities</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
        </select>

        <button className="book-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="movie-card"
              onClick={() =>
                navigate(`/cinemas/${movie.Title}?city=${city}`)
              }
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
              />
              <h3>{movie.Title}</h3>
              <p>Year: {movie.Year}</p>
              <p>Language: English</p>
              <p>⭐ 8.5</p>
            </div>
          ))
        ) : (
          <h2 style={{ textAlign: "center" }}>No Movies Found</h2>
        )}
      </div>
    </div>
  );
}
