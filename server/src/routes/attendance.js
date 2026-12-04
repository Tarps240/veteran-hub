
import { Router } from "express";
import AttendanceEvent from "../models/AttendanceEvent.js";

const router = Router();

// Development-only, read-only demo endpoint.
router.get("/", async (req, res) => {
  try {
    const events = await AttendanceEvent.find()
      .sort({ recordedAt: -1, _id: -1 })
      .limit(100)
      .populate(
        "resident",
        "residentId displayName room"
      )
      .lean();

    res.json({ events });
  } catch (error) {
    console.error("Attendance query failed:", error);
    res.status(500).json({
      error: "Unable to retrieve attendance",
    });
  }
});

export default router;
