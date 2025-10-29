import express from "express";
import Experience from "../models/Experience.js";

const router = express.Router();

// GET /api/experiences
// Returns list of all experiences
router.get("/", async (req, res) => {
  try {
    const experiences = await Experience.find(
      {},
      "title location price imageUrl"
    );
    res.json(experiences);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching experiences", error: err.message });
  }
});

// GET /api/experiences/:id
// Returns details and slot availability for one experience
router.get("/:id", async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }
    res.json(experience);
  } catch (err) {
    res
      .status(500)
      .json({
        message: "Error fetching experience details",
        error: err.message,
      });
  }
});

export default router;
