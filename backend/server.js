const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middlewares
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
  })
);
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "booking_flight", // ✅ تأكد من اسم قاعدة البيانات الجديدة
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    process.exit(1);
  }
  console.log("MySQL Connected");
});

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// GET all bookings
app.get("/api/bookflight", (req, res) => {
  const sql = "SELECT id, name, `from`, `to`, `date` FROM bookflight ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("GET ERROR:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    res.json(results);
  });
});

// POST new booking
app.post("/api/bookflight", (req, res) => {
  const { name, from, to, date } = req.body;

  if (!name || !from || !to || !date) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const sql = "INSERT INTO bookflight (name, `from`, `to`, `date`) VALUES (?, ?, ?, ?)";

  db.query(sql, [name.trim(), from.trim(), to.trim(), date.trim()], (err, result) => {
    if (err) {
      console.error("POST ERROR:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }

    res.status(201).json({
      message: "Flight booked successfully",
      id: result.insertId,
    });
  });
});

// DELETE booking
app.delete("/api/bookflight/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const sql = "DELETE FROM bookflight WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("DELETE ERROR:", err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Booking not found" });
    }
    res.json({ message: "Booking deleted" });
  });
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});