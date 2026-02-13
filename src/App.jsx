import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CinemaList from "./pages/CinemaList";
import ShowTimings from "./pages/ShowTimings";
import BookingConfirmation from "./pages/BookingConfirmation"; // ✅ ADD THIS

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("loggedInUser");
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      {/* ================= AUTH ROUTES ================= */}
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* ================= DASHBOARD ================= */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* ================= CINEMA LIST ================= */}
      <Route
        path="/cinemas/:movieName"
        element={
          <ProtectedRoute>
            <CinemaList />
          </ProtectedRoute>
        }
      />

      {/* ================= SHOW TIMINGS ================= */}
      <Route
        path="/shows/:movieName/:cinemaName"
        element={
          <ProtectedRoute>
            <ShowTimings />
          </ProtectedRoute>
        }
      />

      {/* ================= BOOKING CONFIRMATION ================= */}
      <Route
        path="/confirmation"
        element={
          <ProtectedRoute>
            <BookingConfirmation />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
