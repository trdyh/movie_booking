import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ShowTimings.css";

export default function ShowTimings() {
  const { movieName, cinemaName } = useParams();
  const navigate = useNavigate();

  const decodedMovie = decodeURIComponent(movieName);
  const decodedCinema = decodeURIComponent(cinemaName);

  // Generate next 10 days
  const getNextTenDays = () => {
    const dates = [];
    for (let i = 0; i < 10; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(new Date(date));
    }
    return dates;
  };

  const dateList = getNextTenDays();
  const timings = ["10:00 AM", "1:30 PM", "4:30 PM", "8:00 PM"];

  const [selectedDate, setSelectedDate] = useState(
    dateList[0].toDateString()
  );
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const ticketPrice = 200;

  const rows = ["A", "B", "C", "D", "E"];
  const seatsPerRow = 8;

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBooking = () => {
    const bookingData = {
      movie: decodedMovie,
      cinema: decodedCinema,
      date: selectedDate,
      time: selectedTime,
      seats: selectedSeats,
      total: selectedSeats.length * ticketPrice,
    };

    localStorage.setItem("booking", JSON.stringify(bookingData));
    navigate("/confirmation");
  };

  return (
    <div className="container">
      <h1>🎬 {decodedMovie}</h1>
      <h2>🏢 {decodedCinema}</h2>

      {/* ================= DATE SECTION ================= */}
      <div className="date-section">
        <h3>Select Date</h3>

        <div className="date-buttons">
          {dateList.map((date, index) => {
            const dateString = date.toDateString();
            const isSelected = dateString === selectedDate;

            return (
              <button
                key={index}
                type="button"
                className={`date-btn ${
                  isSelected ? "active-date" : ""
                }`}
                onClick={() => setSelectedDate(dateString)}
              >
                <span>
                  {date.toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </span>
                <strong>{date.getDate()}</strong>
                <span>
                  {date.toLocaleDateString("en-US", {
                    month: "short",
                  })}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TIME SECTION ================= */}
      <div className="time-section">
        <h3>Select Show Time</h3>

        <div className="time-buttons">
          {timings.map((time, index) => (
            <button
              key={index}
              type="button"
              className={`time-btn ${
                selectedTime === time ? "active-time" : ""
              }`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* ================= SEATS ================= */}
      {selectedTime && (
        <>
          <div className="screen">SCREEN THIS WAY</div>

          <p className="front-label">⬇ FRONT ROWS</p>

          <div className="seat-layout">
            {rows.map((row) => (
              <div key={row} className="seat-row">
                {Array.from({ length: seatsPerRow }, (_, i) => {
                  const seatNumber = `${row}${i + 1}`;
                  return (
                    <div
                      key={seatNumber}
                      className={`seat ${
                        selectedSeats.includes(seatNumber)
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => toggleSeat(seatNumber)}
                    >
                      {seatNumber}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <p className="back-label">⬆ BACK ROWS</p>

          {selectedSeats.length > 0 && (
            <div className="summary">
              <h3>Seats: {selectedSeats.join(", ")}</h3>
              <p>Date: {selectedDate}</p>
              <p>Time: {selectedTime}</p>
              <h2>
                Total: ₹ {selectedSeats.length * ticketPrice}
              </h2>

              <button
                className="confirm-btn"
                onClick={handleBooking}
              >
                Confirm Booking
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
