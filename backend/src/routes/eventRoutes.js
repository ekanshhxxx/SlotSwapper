import express from "express";
import Event from "../models/event.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Create a new event (protected)
router.post("/", protect, async (req, res) => {
  try {
    const { title, startTime, endTime, status } = req.body;

    const event = new Event({
      title: title || "Untitled Event",
      startTime,
      endTime,
      status,
      owner: req.user._id, // comes from middleware
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ message: "Error creating event" });
  }
});

// ✅ Get all events of the logged-in user
router.get("/", protect, async (req, res) => {
  try {
    const events = await Event.find({ owner: req.user._id });
    res.status(200).json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ message: "Error fetching events" });
  }
});

export default router;