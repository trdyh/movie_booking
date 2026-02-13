import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Confirmation.css";

export default function BookingConfirmation() {
  const [booking, setBooking] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("booking"));
    setBooking(data);
  }, []);

  if (!booking) return <h2>No Booking Found</h2>;

  const bookingId =
    "BMS" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✅</div>

        <h1>Booking Confirmed!</h1>
        <p className="subtitle">
          Your tickets have been successfully booked 🎉
        </p>

        <div className="ticket">
          <div className="ticket-left">
            <h2>{booking.movie}</h2>
            <p><strong>Cinema:</strong> {booking.cinema}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Seats:</strong> {booking.seats.join(", ")}</p>
          </div>

          <div className="ticket-right">
            <h3>Total Paid</h3>
            <h2>₹ {booking.total}</h2>
            <p className="booking-id">
              Booking ID: {bookingId}
            </p>
          </div>
        </div>

        <button
          className="home-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
