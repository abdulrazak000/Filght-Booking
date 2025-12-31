import React, { useState, useEffect } from "react";
import axios from "axios";

const BookFlight = ({ onBookFlight }) => {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [bookings, setBookings] = useState([]);

  // Load existing bookings
  useEffect(() => {
    const loadBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookflight");
        setBookings(res.data || []);
      } catch (err) {
        console.error("Load bookings error:", err.message);
        if (err.response) console.error("Server response:", err.response.data);
      }
    };
    loadBookings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const FlightData = { name, from, to, date };

    try {
      const res = await axios.post("http://localhost:5000/api/bookflight", FlightData, {
        headers: { "Content-Type": "application/json" },
      });

      const created = {
        id: res.data.id,
        name,
        from,
        to,
        date,
      };

      setBookings((prev) => [created, ...prev]);

      if (typeof onBookFlight === "function") {
        onBookFlight(created);
      }

      setName("");
      setFrom("");
      setTo("");
      setDate("");

      alert(res.data.message || "Flight booked successfully ✅");
    } catch (err) {
      console.error("Booking error:", err.message);
      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Server response:", err.response.data);
        alert(`Error booking flight ❌: ${err.response.data.error || err.message}`);
      } else {
        alert(`Error booking flight ❌: ${err.message}`);
      }
    }
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#eee", width: "600px", borderRadius: "8px" }}>
      <h2>Book your flight</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={name}
            placeholder="Your name"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="text"
            value={from}
            placeholder="From"
            onChange={(e) => setFrom(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="text"
            value={to}
            placeholder="To"
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Book Flight
        </button>
      </form>

      {bookings.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Booked Flights</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>From</th>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>To</th>
                <th style={{ border: "1px solid #ccc", padding: "8px" }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr key={b.id ?? i}>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{b.name}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{b.from}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{b.to}</td>
                  <td style={{ border: "1px solid #ccc", padding: "8px" }}>{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookFlight;
