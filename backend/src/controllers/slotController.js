import Slot from "../models/Slot.js";

export const createSlot = async (req, res) => {
  try {
    const { date, startTime, endTime } = req.body;

    const newSlot = new Slot({
      user: req.user._id,
      date,
      startTime,
      endTime,
    });

    await newSlot.save();
    res.status(201).json({ message: "Slot created successfully", slot: newSlot });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getMySlots = async (req, res) => {
  try {
    const slots = await Slot.find({ user: req.user._id });
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteSlot = async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);

    if (!slot) return res.status(404).json({ message: "Slot not found" });
    if (slot.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this slot" });
    }

    await slot.deleteOne();
    res.status(200).json({ message: "Slot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};