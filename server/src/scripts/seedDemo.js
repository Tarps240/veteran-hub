
import "dotenv/config";
import mongoose from "mongoose";
import Resident from "../models/Resident.js";
import AttendanceEvent from "../models/AttendanceEvent.js";

const demoResidents = [
  { residentId: "RES-001", displayName: "Alex Morgan", room: "A-101" },
  { residentId: "RES-002", displayName: "Jordan Lee", room: "A-102" },
  { residentId: "RES-003", displayName: "Taylor Brooks", room: "B-201" },
  { residentId: "RES-004", displayName: "Casey Rivera", room: "B-202" },
];

async function seedDemo() {
  if (process.env.NODE_ENV !== "development") {
    throw new Error("Demo seeding requires NODE_ENV=development");
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  // Upsert only our known demo residents.
  for (const resident of demoResidents) {
    await Resident.updateOne(
      { residentId: resident.residentId },
      { $set: resident },
      { upsert: true, runValidators: true }
    );
  }

  const residents = await Resident.find({
    residentId: { $in: demoResidents.map((r) => r.residentId) },
  });

  const byId = new Map(
    residents.map((r) => [r.residentId, r])
  );

  const initialStatuses = [
    ["RES-001", "in"],
    ["RES-002", "out"],
    ["RES-003", "in"],
    ["RES-004", "in"],
  ];

  for (const [residentId, status] of initialStatuses) {
    const resident = byId.get(residentId);

    // Avoid duplicate seed events on repeated runs.
    await AttendanceEvent.updateOne(
      {
        resident: resident._id,
        source: "system",
      },
      {
        $setOnInsert: {
          resident: resident._id,
          status,
          source: "system",
          recordedAt: new Date(),
        },
      },
      { upsert: true }
    );
  }

  console.log("Demo residents and attendance seeded.");
}

seedDemo()
  .catch((error) => {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
