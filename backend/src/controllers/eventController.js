import Event from "../models/Event.js";

// 📌 Create a new event (slot)
export const createEvent = async (req, res) => {
  try {
    const { startTime, endTime, status, owner } = req.body;

    if (!startTime || !endTime || !owner) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const event = new Event({
      startTime,
      endTime,
      status: status || "BUSY",
      owner,
    });

    await event.save();
    res.status(201).json({ message: "Event created successfully", event });
  } catch (error) {
    console.error("❌ Error creating event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 📌 Get all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("owner", "name email");
    res.status(200).json(events);
  } catch (error) {
    console.error("❌ Error fetching events:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// 📌 Delete an event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting event:", error);
    res.status(500).json({ message: "Server error" });
  }
};