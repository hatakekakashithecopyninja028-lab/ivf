import express from "express";
import Enquiry from "../models/Enquiry.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    res.json(enquiry);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.json(enquiries);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// DELETE enquiry (admin)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.json({ message: "Enquiry Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
