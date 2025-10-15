import Hero from "../components/Hero";
import FeaturedRooms from "../components/FeaturedRooms";

function Home() {
  return (
    <>
      <Hero />
      <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Featured Rooms</h2>
      <FeaturedRooms />
    </>
  );
}

export default Home;
