

import mongoose from "mongoose";

const attendanceEventSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resident",
      required: true,
      index: true,  
    },

    status: {
      type: String,
      enum: ["in", "out"],
      required: true,  
    },
    
    recordedAt: {
      type: Date,
      default: Date.now,
      required: true,  
    },

    source: {
      type: String,
      enum: ["resident-demo", "staff-demo", "system"],
      default: "resident-demo",  
    },
  },
  {
    timestamps: true,
  }
);

attendanceEventSchema.index({
  resident: 1,
  recordedAt: -1,  
});

export default mongoose.model(
  "AttendanceEvent",
  attendanceEventSchema  
);