function ServicesCard({ service }) {
  return (
    <div style={{ textAlign: "center", margin: "1rem", border: "1px solid #ccc", borderRadius: "10px", padding: "1rem" }}>
      <img src={service.image} alt={service.name} style={{ width: "100px", height: "100px", borderRadius: "50%" }} />
      <h3>{service.name}</h3>
    </div>
  );
}

export default ServicesCard;
