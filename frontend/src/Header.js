  
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        ✈ <span>Flight Booking App</span>
      </div>
      <nav className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/About">About Us</Link>
        <Link to="/Flights">Flights</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/rate">Rate</Link>
      </nav>
    </header>
  );
};

export default Header;