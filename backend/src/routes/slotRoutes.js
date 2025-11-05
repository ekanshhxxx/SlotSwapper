import express from "express";
import { createSlot, getMySlots, deleteSlot } from "../controllers/slotController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createSlot);
router.get("/", protect, getMySlots);
router.delete("/:id", protect, deleteSlot);

export default router;