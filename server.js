const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory users array
let users = [];

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Server is working!");
});

// GET all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// CREATE a new user
app.post("/api/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    ...req.body
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Start server
app.listen(PORT, () => {
  console.log('Server running on http://localhost:${PORT}');
});