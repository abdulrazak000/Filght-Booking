import React from 'react';
import myImage2 from './screen3.jpg';

function About() {
  return (
    <main className="container about-page">
      <section className="about-hero">
        <div className="about-text">
          <h2>About FlightBooking</h2>
          <p className="lead">We make flying easier — find the best fares, book quickly, and travel with confidence.</p>
          <p className="muted">Founded by travellers and engineers, FlightBooking combines smart search, transparent pricing, and dedicated support to simplify your journey from search to takeoff.</p>
        </div>
        <div className="about-media">
          <img src={myImage2} alt="team" />
        </div>
      </section>

      <section className="about-values">
        <div className="card">
          <h3>Our Mission</h3>
          <p>Deliver a seamless booking experience that saves time and money for every traveller.</p>
        </div>
        <div className="card">
          <h3>Our Promise</h3>
          <p>Clear pricing, reliable support, and a fast checkout so you can focus on your trip.</p>
        </div>
        <div className="card">
          <h3>Our Team</h3>
          <p>A passionate group of aviation experts, designers, and engineers building tools people love.</p>
        </div>
      </section>
    </main>
  );
}

export default About;