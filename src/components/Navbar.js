import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>HILL STATION</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/booking">Booking</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/my-bookings">My Bookings</Link></li> 
         <li><Link to="/staff">Staff View</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
