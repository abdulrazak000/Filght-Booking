
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import myImage3 from './screen2.jpg';

function Home() {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <main className="container">
      <section className="hero">
        <div className="hero-body">
          <h1>Welcome to FlightBooking</h1>
          <p className="subtitle">Smart search, best prices, and seamless booking — your next trip starts here.</p>
          <div className="hero-actions">
            <Link to="/Flights" className="cta">Search Flights</Link>
            <button
              type="button"
              className="ghost why-toggle"
              onClick={() => setShowWhy((v) => !v)}
              aria-expanded={showWhy}
            >
              Why choose us
            </button>
          </div>

          <div className="why-inline">
            {showWhy && (
              <div className="why-panel">
                <p className="why-text">We offer competitive prices, easy booking flow, and 24/7 customer support to make travel simple.</p>
                <button className="hide-btn" onClick={() => setShowWhy(false)}>Hide</button>
              </div>
            )}
          </div>
        </div>
        <div className="hero-media">
          <img src={myImage3} alt="scenic view" />
        </div>
      </section>

      <section id="features" className="features">
        <div className="feature">
          <h3>Best fares</h3>
          <p>We compare hundreds of airlines to get you the best deal.</p>
        </div>
        <div className="feature">
          <h3>Easy booking</h3>
          <p>Fast checkout and clear policies — book with confidence.</p>
        </div>
        <div className="feature">
          <h3>24/7 support</h3>
          <p>Helpful support whenever you need it, before and after booking.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;