import SwapRequest from "../models/swapRequest.js";
import Event from "../models/Event.js";

// ✅ Create a new swap request
export const createSwapRequest = async (req, res) => {
  try {
    const { receiver, mySlot, theirSlot } = req.body;
    const requester = req.user.id; // comes from auth middleware

    // prevent sending swap to yourself
    if (receiver === requester) {
      return res.status(400).json({ message: "You cannot send a swap to yourself." });
    }

    // check if both slots exist
    const myEvent = await Event.findById(mySlot);
    const theirEvent = await Event.findById(theirSlot);

    if (!myEvent || !theirEvent) {
      return res.status(404).json({ message: "One or both events not found." });
    }

    // create swap request
    const swapRequest = new SwapRequest({
      requester,
      receiver,
      mySlot,
      theirSlot,
    });

    await swapRequest.save();
    res.status(201).json({ message: "Swap request sent successfully", swapRequest });
  } catch (error) {
    console.error("❌ Error creating swap request:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all swap requests for logged-in user
export const getSwapRequests = async (req, res) => {
  try {
    const userId = req.user.id;

    const requests = await SwapRequest.find({
      $or: [{ requester: userId }, { receiver: userId }],
    })
      .populate("requester", "name email")
      .populate("receiver", "name email")
      .populate("mySlot")
      .populate("theirSlot");

    res.status(200).json(requests);
  } catch (error) {
    console.error("❌ Error fetching swap requests:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update swap request status (accept/reject) and swap event owners if accepted
// ✅ Update swap request status (accept/reject)
export const updateSwapStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // ACCEPTED or REJECTED
    const userId = req.user.id;

    const swap = await SwapRequest.findById(id)
      .populate("mySlot")
      .populate("theirSlot");

    if (!swap) return res.status(404).json({ message: "Swap request not found" });

    // Only receiver can respond
    if (swap.receiver.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized to respond to this request" });
    }

    // Update swap request status
    swap.status = status;

    if (status === "ACCEPTED") {
      // Swap the owners of the events
      const myEvent = swap.mySlot;
      const theirEvent = swap.theirSlot;

      const tempOwner = myEvent.owner;
      myEvent.owner = theirEvent.owner;
      theirEvent.owner = tempOwner;

      // Optional: update event statuses
      myEvent.status = "SWAPPABLE";
      theirEvent.status = "SWAPPABLE";

      await myEvent.save();
      await theirEvent.save();
    }

    await swap.save();

    res.status(200).json({
      message:
        status === "ACCEPTED"
          ? "Swap request accepted and events swapped successfully."
          : `Swap request ${status.toLowerCase()} successfully.`,
      swap,
    });
  } catch (error) {
    console.error("❌ Error updating swap status:", error);
    res.status(500).json({ message: "Server error" });
  }
};