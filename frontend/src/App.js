import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import AvailableFlights from './AvailableFlights';
import Contact from './Contact';
import Rate from './Rate';
import BookFlight from './BookFlight';
import Login from './Login';

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/Login";

  return (
    <div style={{ padding: '0px' }}>
      {!isLoginPage && <Header />}
      {!isLoginPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Navigate to="/Login" replace />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Flights" element={<AvailableFlights />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/rate" element={<Rate />} />
        <Route path="/BookFlight" element={<BookFlight />} />
        <Route path="*" element={<Navigate to="/Login" replace />} />
      </Routes>

      {!isLoginPage && <Footer />}
    </div>
  );
}

export default function RootApp() {
  return (
    <HashRouter>
      <App />
    </HashRouter>
  );
}