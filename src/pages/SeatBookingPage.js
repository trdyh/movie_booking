import { useParams } from "react-router-dom";
import { useState } from "react";

export default function SeatBookingPage() {
  const { movieName, date, time } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Create a 5x8 grid of seats
  const rows = ["A", "B", "C", "D", "E"];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8];

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#1a1a1a', color: 'white', minHeight: '100vh' }}>
      <h2>{decodeURIComponent(movieName)}</h2>
      <p>{decodeURIComponent(date)} | {decodeURIComponent(time)}</p>

      {/* Cinema Screen Design */}
      <div style={{ 
        width: '60%', height: '10px', background: 'white', 
        margin: '40px auto', borderRadius: '50%', boxShadow: '0 10px 20px rgba(255,255,255,0.5)' 
      }}></div>
      <p style={{ fontSize: '12px', color: '#888' }}>SCREEN THIS WAY</p>

      {/* Seat Grid */}
      <div style={{ marginTop: '50px' }}>
        {rows.map(row => (
          <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
            {cols.map(col => {
              const seatId = `${row}${col}`;
              const isSelected = selectedSeats.includes(seatId);
              return (
                <button
                  key={seatId}
                  onClick={() => toggleSeat(seatId)}
                  style={{
                    width: '35px', height: '35px',
                    backgroundColor: isSelected ? '#4CAF50' : '#444',
                    border: 'none', borderRadius: '5px',
                    cursor: 'pointer', color: 'white', fontSize: '10px'
                  }}
                >
                  {seatId}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px' }}>
        <p>Selected Seats: {selectedSeats.join(', ') || 'None'}</p>
        <button style={{
          padding: '10px 40px', backgroundColor: '#ff4d4d', color: 'white',
          border: 'none', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer'
        }}>
          Pay Now
        </button>
      </div>
    </div>
  );
}