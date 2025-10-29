import mongoose from "mongoose";
import dotenv from "dotenv";
import Experience from "./models/Experience.js";

dotenv.config();

const dbURI = process.env.MONGODB_URI;

const experiences = [
  {
    title: "Kayaking",
    location: "Udupi, Karnataka",
    price: 999,
    description:
      "Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.",
    imageUrl:
      "https://images.unsplash.com/photo-1480480565647-1c4385c7c0bf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331",
    availability: [
      {
        date: "2025-10-22",
        slots: [
          { time: "07:00 am", availableSlots: 4 },
          { time: "09:00 am", availableSlots: 2 },
          { time: "1:00 pm", availableSlots: 0 },
        ],
      },
      {
        date: "2025-10-23",
        slots: [
          { time: "07:00 am", availableSlots: 10 },
          { time: "09:00 am", availableSlots: 8 },
          { time: "1:00 pm", availableSlots: 5 },
        ],
      },
    ],
  },
  {
    title: "Nandi Hills Sunrise",
    location: "Bangalore",
    price: 899,
    description:
      "Witness the magical sunrise from Nandi Hills. A curated small-group experience with a certified guide. Transport and breakfast included.",
    imageUrl:
      "https://images.unsplash.com/photo-1642420022309-5822ac8cfb5c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
    availability: [
      {
        date: "2025-10-22",
        slots: [
          { time: "04:00 am", availableSlots: 15 },
          { time: "04:30 am", availableSlots: 10 },
        ],
      },
      {
        date: "2025-10-23",
        slots: [
          { time: "04:00 am", availableSlots: 15 },
          { time: "04:30 am", availableSlots: 12 },
        ],
      },
    ],
  },
  {
    title: "Coffee Trail",
    location: "Coorg",
    price: 1299,
    description:
      "Walk through the lush coffee plantations of Coorg. Learn about coffee making from bean to cup. Includes a guided tour and coffee tasting.",
    imageUrl:
      "https://images.unsplash.com/photo-1677123620578-ff40641363e1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    availability: [
      {
        date: "2025-10-24",
        slots: [
          { time: "10:00 am", availableSlots: 10 },
          { time: "2:00 pm", availableSlots: 10 },
        ],
      },
    ],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log("MongoDB connected for seeding...");

    await Experience.deleteMany({});
    console.log("Cleared existing experiences.");

    await Experience.insertMany(experiences);
    console.log("Seeded new experiences.");
  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedDB();
