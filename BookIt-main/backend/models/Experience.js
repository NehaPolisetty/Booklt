import mongoose from "mongoose";

const SlotSchema = new mongoose.Schema({
  time: {
    type: String,
    required: true,
  }, // e.g., "09:00 am"
  availableSlots: {
    type: Number,
    required: true,
    min: 0,
  },
});

const DateAvailabilitySchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
  }, // e.g., "2025-10-22"
  slots: [SlotSchema],
});

const ExperienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  availability: [DateAvailabilitySchema],
});

const Experience = mongoose.model("Experience", ExperienceSchema);
export default Experience;
