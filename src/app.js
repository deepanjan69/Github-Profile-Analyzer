require("dotenv").config();

const express = require("express");

const githubRoutes = require("./routes/githubRoutes");

const app = express();

app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("GitHub Profile Analyzer API Running");
});

// API Routes
app.use("/api", githubRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});