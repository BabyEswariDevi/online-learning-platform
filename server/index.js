require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const courseRoutes = require("./routes/courses");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Test routes
app.get("/api/test/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice", email: "alice@example.com", role: "student" },
    { id: 2, name: "Bob", email: "bob@example.com", role: "instructor" }
  ]);
});

app.get("/api/test/courses", (req, res) => {
  res.json([
    { id: 1, title: "Math 101", description: "Basic math course", instructor: "Bob" },
    { id: 2, title: "History 101", description: "Intro to history", instructor: "Bob" }
  ]);
});

app.get("/test", (req, res) => {
  res.send("Backend is running!");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}

startServer();
