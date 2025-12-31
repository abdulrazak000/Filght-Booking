import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="nav-links main-nav">
      <Link to="/home">Home</Link>
      <Link to="/About">About Us</Link>
      <Link to="/Flights">Flights</Link>
      <Link to="/Contact">Contact</Link>
      <Link to="/rate">Rate</Link>
    </nav>
  );
}

export default Navbar;