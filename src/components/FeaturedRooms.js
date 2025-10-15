function FeaturedRooms() {
  const rooms = [
    { name: "Luxury Suite", image: "/images/room1.png", price: "$250/night" },
    { name: "Cottage Room", image: "/images/room2.png", price: "$180/night" },
    { name: "Single Room", image: "/images/room3.png", price: "$100/night" }
  ];

  return (
    <div style={{ display: "flex", justifyContent: "space-around", margin: "2rem 0" }}>
      {rooms.map((room, index) => (
        <div key={index} style={{ textAlign: "center" }}>
          <img src={room.image} alt={room.name} style={{ width: "300px", borderRadius: "10px" }} />
          <h3>{room.name}</h3>
          <p>{room.price}</p>
        </div>
      ))}
    </div>
  );
}

export default FeaturedRooms;
