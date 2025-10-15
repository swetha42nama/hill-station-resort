import { useState, useEffect } from "react";

function BookingForm({ preSelectedServices = [] }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    room: "Luxury Suite",
    guests: 1,
    checkin: "",
    checkout: ""
  });

  const [price, setPrice] = useState(0);
  const [servicesSelected, setServicesSelected] = useState(preSelectedServices);

  // Recalculate price whenever form data or selected services change
  useEffect(() => {
    const calculatePrice = (data) => {
      const roomPrices = {
        "Luxury Suite": 250,
        "Cottage Room": 180,
        "Single Room": 100
      };

      const { room, checkin, checkout, services } = data;

      if (!checkin || !checkout) {
        setPrice(0);
        return;
      }

      const checkinDate = new Date(checkin);
      const checkoutDate = new Date(checkout);
      const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
      if (nights <= 0) {
        setPrice(0);
        return;
      }

      let basePrice = roomPrices[room];

      // Seasonal pricing: June-August +20%
      const month = checkinDate.getMonth() + 1;
      if (month >= 6 && month <= 8) basePrice *= 1.2;

      let total = basePrice * nights;

      // Add extra service cost ($50 per service)
      if (services && services.length > 0) total += services.length * 50;

      // Discount for stays longer than 3 nights
      if (nights > 3) total *= 0.9;

      setPrice(total.toFixed(2));
    };

    calculatePrice({ ...formData, services: servicesSelected });
  }, [formData, servicesSelected]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const updatedBookings = [
      ...existingBookings,
      { ...formData, services: servicesSelected, totalPrice: price },
    ];
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    alert(`Booking Confirmed! Total Price: $${price}`);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      room: "Luxury Suite",
      guests: 1,
      checkin: "",
      checkout: ""
    });
    setPrice(0);
    setServicesSelected([]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "400px",
        margin: "auto",
        background: "white",
        padding: "2rem",
        borderRadius: "10px",
        boxShadow: "0px 0px 10px #ccc"
      }}
    >
      <input
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <select name="room" value={formData.room} onChange={handleChange}>
        <option>Luxury Suite</option>
        <option>Cottage Room</option>
        <option>Single Room</option>
      </select>

      <input
        type="number"
        name="guests"
        min="1"
        placeholder="Guests"
        value={formData.guests}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="checkin"
        value={formData.checkin}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="checkout"
        value={formData.checkout}
        onChange={handleChange}
        required
      />

      <p>
        <strong>Selected Services:</strong>{" "}
        {servicesSelected.length > 0 ? servicesSelected.join(", ") : "None"}
      </p>

      <p style={{ fontWeight: "bold" }}>
        Total Price: {price > 0 ? `$${price}` : "Enter dates to calculate"}
      </p>

      <button
        type="submit"
        style={{
          marginTop: "10px",
          padding: "10px",
          background: "gold",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Book Now
      </button>
    </form>
  );
}

export default BookingForm;
