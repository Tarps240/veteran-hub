import {
    initialStations,
    initialAssignments,
} from "../data/demoStations";

const STORAGE_KEY = "veteranHubStationsDemoV1";

function createInitialState() {
  return {
    stations: initialStations,
    assignments: initialAssignments,
    reminders: {},
  };  
}

export function getStationData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const parsed = JSON.parse(stored);
      
      if (
        Array.isArray(parsed.stations) &&
        Array.isArray(parsed.assignments)
      ) {
        return {
          ...createInitialState(),
          ...parsed,
          reminders: parsed.reminders || {},  
        };
      }
    }
  } catch (error) {
    console.error("Unable to read station data:", error);
  }  

  return createInitialState();
}

export function saveStationData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("stations-updated"));  
}

export function subscribeToStations(callback) {
  window.addEventListener("stations-updated", callback);
  window.addEventListener("storage", callback);
  
  return () => {
    window.removeEventListener("stations-updated", callback);
    window.removeEventListener("storage", callback);
  };
}