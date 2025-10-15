import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import StaffView from "./pages/StaffView";
import BookingHistory from "./pages/BookingHistory";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/staff" element={<StaffView />} />
        <Route path="/my-bookings" element={<BookingHistory />} />
       

      </Routes>
    </Router>
  );
}

export default App;
