import BookingForm from "../components/BookingForm";
import { useEffect, useState } from "react";

function Booking() {
  const [preSelectedServices, setPreSelectedServices] = useState([]);

  useEffect(() => {
    const storedServices = JSON.parse(localStorage.getItem("preSelectedServices")) || [];
    setPreSelectedServices(storedServices);

    // Clear after loading so next time it doesn’t repeat
    localStorage.removeItem("preSelectedServices");
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "2rem 0" }}>Book Your Room</h2>
      <BookingForm preSelectedServices={preSelectedServices} />
    </div>
  );
}

export default Booking;
