import express from "express";
import Booking from "../models/Booking.js";
import Experience from "../models/Experience.js";

const router = express.Router();

// POST /api/bookings
// Accepts booking details and stores them
router.post("/", async (req, res) => {
  const { experienceId, name, email, date, time, qty, total } = req.body;

  // 1. Basic validation
  if (!experienceId || !name || !email || !date || !time || !qty || !total) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // 2. Find the experience
    const experience = await Experience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    // 3. Find the specific date and slot
    const dateEntry = experience.availability.find((a) => a.date === date);
    if (!dateEntry) {
      return res
        .status(400)
        .json({ message: "No availability for selected date" });
    }

    const slotEntry = dateEntry.slots.find((s) => s.time === time);
    if (!slotEntry) {
      return res
        .status(400)
        .json({ message: "No availability for selected time" });
    }

    // 4. Check if slots are available (THE CRITICAL STEP)
    if (slotEntry.availableSlots < qty) {
      return res.status(400).json({
        message: `Not enough slots available. Only ${slotEntry.availableSlots} left.`,
      });
    }

    // 5. If available, decrement slots and save the experience
    slotEntry.availableSlots -= qty;
    await experience.save();

    // 6. Create the new booking
    const bookingRef = `HUF${Date.now().toString().slice(-6)}`; // Simple ref ID

    const newBooking = new Booking({
      experienceId,
      experienceTitle: experience.title,
      name,
      email,
      date,
      time,
      quantity: qty,
      totalPrice: total,
      bookingRef,
    });

    const savedBooking = await newBooking.save();

    // 7. Send confirmation
    res.status(201).json({
      message: "Booking confirmed!",
      bookingRef: savedBooking.bookingRef,
    });
  } catch (err) {
    console.error("Booking error:", err);
    res
      .status(500)
      .json({ message: "Server error during booking", error: err.message });
  }
});

export default router;
