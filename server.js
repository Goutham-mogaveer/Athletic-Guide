const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API route (this is where your JSON goes)
app.get("/api/workouts", (req, res) => {
  res.json([
    { name: "Push Ups" },
    { name: "Squats" },
    { name: "Plank" }
  ]);
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
s