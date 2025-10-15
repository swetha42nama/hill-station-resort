import { useEffect, useState } from "react";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(storedBookings);
  }, []);

  const handleCancel = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "2rem auto", display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
      {bookings.length === 0 ? (
        <p style={{ textAlign: "center", gridColumn: "1/-1" }}>No bookings yet.</p>
      ) : (
        bookings.map((b, i) => (
          <div key={i} style={{
            background: "#fff",
            padding: "1.5rem",
            borderRadius: "10px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: "10px"
          }}>
            <h3>{b.name}</h3>
            <p><strong>Room:</strong> {b.room}</p>
            <p><strong>Guests:</strong> {b.guests}</p>
            <p><strong>Check-in:</strong> {b.checkin}</p>
            <p><strong>Check-out:</strong> {b.checkout}</p>
            <p><strong>Services:</strong> {b.services && b.services.length > 0 ? b.services.join(", ") : "None"}</p>
            <p><strong>Total:</strong> ${b.totalPrice}</p>
            <button
              onClick={() => handleCancel(i)}
              style={{
                padding: "8px",
                background: "red",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "auto"
              }}
            >
              Cancel Booking
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BookingHistory;
