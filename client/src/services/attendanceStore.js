const STORAGE_KEY = "veteranHubAttendanceDemoV1";
const EVENT_NAME = "attendance-updated";

const initialResidents = [
  { id: "RES-001", name: "Scott Lewis", room: "308"},
  { id: "RES-002", name: "Tom Himes", room: "308"},
  { id: "RES-003", name: "Kevin Kellog", room: "308"},
  { id: "RES-004", name: "Ladd Parker", room: "214"},
];

export const DEMO_RESIDENT_ID = "RES-001";

function initialData() {
  return {
    residents: initialResidents,
    events: [
      { id: "seed-1", residentId: "RES-001", status: "in", timestamp: null },
      { id: "seed-2", residentId: "RES-002", status: "out", timestamp: null },
      { id: "seed-3", residentId: "RES-003", status: "in", timestamp: null },
      { id: "seed-4", residentId: "RES-004", status: "in", timestamp: null },
    ],
  };
}

export function getAttendanceData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (
        Array.isArray(parsed.residents) &&
        Array.isArray(parsed.events)
      ) {
        // Keep the current demo roster while preserving attendance history.
        const updated = {
          ...parsed,
          residents: initialResidents,
        };

        // Save the corrected roster without deleting existing events.
        if (
          JSON.stringify(parsed.residents) !==
          JSON.stringify(initialResidents)
        ) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated)
          );
        }

        return updated;
      }
    }
  } catch (error) {
    console.error("Attendance storage error:", error);
  }

  return initialData();
}

export function getResidentStatus(data, residentId) {
  const events = data.events.filter(
    (event) => event.residentId === residentId
  );

  const lastEvent = events[events.length - 1];

  return lastEvent?.status || "unknown";
}

export function updateAttendance(residentId, status) {
  if (!["in", "out"].includes(status)) {
    throw new Error("Invalid attendance status");
  }

  const data = getAttendanceData();

  if (!data.residents.some((r) => r.id === residentId)) {
    throw new Error("Resident not found");
  }

  if (getResidentStatus(data, residentId) === status) {
    return data;
  }

  const event = {
    id: crypto.randomUUID(),
    residentId,
    status,
    timestamp: new Date().toISOString(),
    source: "resident-demo",
  };

  const updated = {
    ...data,
    events: [...data.events, event],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(EVENT_NAME));

  return updated;
}

export function subscribeToAttendance(callback) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}