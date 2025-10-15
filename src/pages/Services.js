import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  const services = [
    { name: "Spa & Wellness", image: "/images/spa.png", type: "Relaxation", price: 50 },
    { name: "Bonfire Nights", image: "/images/bonfire.png", type: "Dining", price: 40 },
    { name: "Trekking", image: "/images/trekking.png", type: "Adventure", price: 60 },
    { name: "Photography Tours", image: "/images/photography.png", type: "Adventure", price: 45 },
    { name: "Horse Riding", image: "/images/horse.png", type: "Adventure", price: 55 },
    { name: "Gourmet Dinner", image: "/images/dining.png", type: "Dining", price: 70 },
  ];

  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);

  const badgeColors = {
    Adventure: "#ff7f50",
    Relaxation: "#6a5acd",
    Dining: "#ffa500",
  };

  // Filter services
  const filteredServices = services
    .filter((s) => filter === "All" || s.type === filter)
    .filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // Toggle service selection
  const toggleService = (serviceName) => {
    if (selectedServices.includes(serviceName)) {
      setSelectedServices(selectedServices.filter((s) => s !== serviceName));
    } else {
      setSelectedServices([...selectedServices, serviceName]);
    }
  };

  // Calculate total price of selected services
  const totalPrice = selectedServices
    .map((name) => services.find((s) => s.name === name)?.price || 0)
    .reduce((a, b) => a + b, 0);

  const proceedToBooking = () => {
    localStorage.setItem("preSelectedServices", JSON.stringify(selectedServices));
    navigate("/booking");
  };

  return (
    <>
      <h2 style={{ textAlign: "center", margin: "2rem 0" }}>Our Services</h2>

      {/* Search Bar */}
      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search services..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px", width: "250px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
      </div>

      {/* Filter Buttons */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        {["All", "Adventure", "Relaxation", "Dining"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              margin: "0 5px",
              padding: "10px 15px",
              background: filter === type ? "gold" : "#ccc",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
        {filteredServices.map((service, index) => {
          const isSelected = selectedServices.includes(service.name);
          return (
            <div
              key={index}
              onClick={() => toggleService(service.name)}
              style={{
                position: "relative",
                width: "250px",
                border: `2px solid ${isSelected ? "gold" : "#ccc"}`,
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: isSelected ? "0px 5px 20px #aaa" : "0px 0px 10px #ccc",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s, border 0.2s",
                transform: isSelected ? "scale(1.05)" : "scale(1)",
              }}
            >
              <img
                src={service.image}
                alt={service.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <div style={{ padding: "1rem" }}>
                <h3 style={{ margin: "0 0 10px 0" }}>{service.name}</h3>
                <span
                  style={{
                    background: badgeColors[service.type],
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    fontSize: "0.8rem",
                  }}
                >
                  {service.type}
                </span>
                <p style={{ marginTop: "5px", fontWeight: "bold" }}>${service.price}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Services Summary */}
      {selectedServices.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <p>
            <strong>Selected Services:</strong> {selectedServices.join(", ")}
          </p>
          <p>
            <strong>Total Service Price:</strong> ${totalPrice}
          </p>
          <button
            onClick={proceedToBooking}
            style={{
              padding: "10px 20px",
              background: "gold",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Proceed to Booking
          </button>
        </div>
      )}
    </>
  );
}

export default Services;
