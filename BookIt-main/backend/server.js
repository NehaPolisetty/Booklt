import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Import routes
import experienceRoutes from "./routes/experiences.js";
import bookingRoutes from "./routes/bookings.js";
import promoRoutes from "./routes/promo.js";

// Load .env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows requests from your frontend
app.use(express.json()); // Parses incoming JSON payloads

// Database Connection
const dbURI = process.env.MONGODB_URI;
if (!dbURI) {
  console.error("Error: MONGODB_URI is not defined in .env file");
  process.exit(1);
}

mongoose
  .connect(dbURI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// API Routes
app.get("/", (req, res) => {
  res.send("BookIt API is running...");
});

app.use("/api/experiences", experienceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/promo", promoRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
