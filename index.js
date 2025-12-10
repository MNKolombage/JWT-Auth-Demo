const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

// Fake demo user
const users = [
  {
    id: 1,
    username: "maleesha",
    password: "$2y$10$WPJ51xhxqXDX/ypx1EjC0OQxjkBLz5k7nfDK660IvKQH0t9MlOQNO" // "12345"
  }
];

// LOGIN Route
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ id: user.id }, "SECRET_KEY", { expiresIn: "1h" });

  res.json({ message: "Login successful", token });
});

// Middleware for JWT verification
function verifyToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.status(403).json({ message: "Token required" });

  jwt.verify(token, "SECRET_KEY", (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.user = decoded;
    next();
  });
}

// Protected Route
app.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "Welcome!", userId: req.user.id });
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
