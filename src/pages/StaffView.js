import { useEffect, useState } from "react";

function StaffView() {
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(storedBookings);

    const storedInquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
    setInquiries(storedInquiries);
  }, []);

  const handleCancelBooking = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "2rem auto", display: "grid", gap: "40px" }}>
      <section>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>All Bookings</h2>
        {bookings.length === 0 ? (
          <p style={{ textAlign: "center" }}>No bookings yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {bookings.map((b, i) => (
              <div key={i} style={{
                background: "#fff",
                padding: "1rem",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                gap: "5px"
              }}>
                <h3>{b.name}</h3>
                <p><strong>Room:</strong> {b.room}</p>
                <p><strong>Guests:</strong> {b.guests}</p>
                <p><strong>Check-in:</strong> {b.checkin}</p>
                <p><strong>Check-out:</strong> {b.checkout}</p>
                <p><strong>Services:</strong> {b.services && b.services.length > 0 ? b.services.map((s, j) => (
                  <span key={j} style={{
                    margin: "2px",
                    padding: "2px 5px",
                    background: "#f1c40f",
                    borderRadius: "5px",
                    fontSize: "0.8rem",
                    display: "inline-block"
                  }}>{s}</span>
                )) : "None"}</p>
                <p><strong>Total:</strong> ${b.totalPrice}</p>
                <button
                  onClick={() => handleCancelBooking(i)}
                  style={{
                    padding: "5px",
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
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Contact Inquiries</h2>
        {inquiries.length === 0 ? (
          <p style={{ textAlign: "center" }}>No inquiries yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {inquiries.map((inq, i) => (
              <div key={i} style={{
                background: "#fff",
                padding: "1rem",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
              }}>
                <p><strong>Name:</strong> {inq.name}</p>
                <p><strong>Email:</strong> {inq.email}</p>
                <p><strong>Message:</strong> {inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default StaffView;
