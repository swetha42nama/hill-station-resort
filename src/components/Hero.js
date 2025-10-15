function Hero() {
  return (
    <section
      style={{
        width: "100%",
        height: "90vh",
        backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/images/hill-hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", fontWeight: "bold" }}>
        Welcome to Hill Station Luxury Resort
      </h1>
      <p style={{ fontSize: "1.2rem", maxWidth: "600px", marginBottom: "2rem" }}>
        Experience breathtaking views, luxury rooms, and unforgettable adventures.
      </p>
      <a
        href="/booking"
        style={{
          padding: "15px 30px",
          backgroundColor: "gold",
          color: "#000",
          textDecoration: "none",
          fontWeight: "bold",
          borderRadius: "5px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0px 6px 15px rgba(0,0,0,0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.3)";
        }}
      >
        Book Your Stay
      </a>
    </section>
  );
}

export default Hero;
