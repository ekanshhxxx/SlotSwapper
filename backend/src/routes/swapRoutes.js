import express from "express";
import { createSwapRequest, getSwapRequests, updateSwapStatus } from "../controllers/swapController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createSwapRequest); // send swap request
router.get("/", protect, getSwapRequests); // view sent/received swaps
router.put("/:id", protect, updateSwapStatus); // accept/reject

export default router;