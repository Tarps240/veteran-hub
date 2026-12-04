

import mongoose from "mongoose";

const residentSchema = new mongoose.Schema(
  {
    residentId: {
      type: String,
      required: true,
      unique: true,
      trim: true,  
    },

    displayName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,  
    },

    room: {
      type: String,
      default: "",
      trim: true,  
    },

    isActive: {
      type: Boolean,
      default: true,  
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Resident", residentSchema);