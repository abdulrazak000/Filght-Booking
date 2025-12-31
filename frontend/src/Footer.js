import React from 'react';

function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h3 className="brand-name">FlightBooking</h3>
          <p className="brand-tag">Explore. Book. Fly.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Flights</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <address>
            <div>Email: support@flightbooking.com</div>
            <div>Phone: +961 03 123456</div>
          </address>
          <div className="socials" aria-hidden="true">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="social" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2V12h2.2V9.7c0-2.2 1.3-3.4 3.3-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 2.9h-1.9v7A10 10 0 0022 12z"/></svg>
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="social" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M22 5.9c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.4-1.7-.7.4-1.4.7-2.2.9A3.7 3.7 0 0016.1 5c-2 0-3.6 1.7-3.6 3.8 0 .3 0 .6.1.9-3-.2-5.7-1.6-7.5-3.8-.3.5-.5 1-.5 1.6 0 1.2.6 2.3 1.6 2.9-.5 0-1-.2-1.4-.4v.1c0 1.8 1.3 3.3 3 3.7-.3.1-.7.1-1 .1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3 2.3A7.5 7.5 0 013 19.6 10.6 10.6 0 0010.9 22c6.5 0 10-5.7 10-10.6v-.5c.7-.5 1.2-1.1 1.6-1.8-.6.3-1.3.5-2 .6z"/></svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="social" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.3A4.7 4.7 0 1016.7 13 4.7 4.7 0 0012 8.3zm5.3-2.8a1.1 1.1 0 11-1.1 1.1 1.1 1.1 0 011.1-1.1z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-newsletter">
          <h4>Stay updated</h4>
          <p>Get exclusive deals and travel tips.</p>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <label htmlFor="email" className="visually-hidden">Email</label>
            <input id="email" type="email" placeholder="Your email" aria-label="Email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 FlightBooking. All rights reserved.</p>
        <p className="small">Made with ♥ for travellers</p>
      </div>
    </footer>
  );
}

export default Footer;