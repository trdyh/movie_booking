import { useParams, useNavigate, useSearchParams } from "react-router-dom";

export default function CinemaList() {
  const { movieName } = useParams();
  const [searchParams] = useSearchParams();
  const city = searchParams.get("city") || "All";
  const navigate = useNavigate();

  const cinemas = [
    { name: "PVR Cinemas", location: "Hyderabad" },
    { name: "INOX", location: "Mumbai" },
    { name: "AMB Cinemas", location: "Hyderabad" },
    { name: "Cinepolis", location: "Delhi" },
  ];

  // Filter cinemas by city if a specific city is selected
  const filteredCinemas = city === "All" 
    ? cinemas 
    : cinemas.filter(cinema => cinema.location === city);

  return (
    <div className="cinema-page">
      <h2>🎥 {movieName} - Available Cinemas</h2>
      <p>📍 City: {city}</p>

      {filteredCinemas.length > 0 ? (
        <div className="cinema-grid">
          {filteredCinemas.map((cinema, index) => (
            <div
              key={index}
              className="cinema-card"
              onClick={() =>
                navigate(`/shows/${movieName}/${cinema.name}`)
              }
            >
              <h3>{cinema.name}</h3>
              <p>📍 {cinema.location}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No cinemas found in {city}</p>
      )}
    </div>
  );
}
