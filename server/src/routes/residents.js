
import { Router } from "express";
import Resident from "../models/Resident.js";

const router = Router();

// Development-only, read-only demo endpoint.
// Do not expose resident records publicly in production.
router.get("/", async (req, res) => {
  try {
    const residents = await Resident.find({
      isActive: true,
    })
      .select("residentId displayName room isActive")
      .sort({ displayName: 1 })
      .lean();

    res.json({ residents });
  } catch (error) {
    console.error("Residents query failed:", error);
    res.status(500).json({
      error: "Unable to retrieve residents",
    });
  }
});

export default router;
