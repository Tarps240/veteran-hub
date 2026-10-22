import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { demoResidents } from "../../data/demoStations";

import {
  getStationData,
  saveStationData,
  subscribeToStations,
} from "../../services/stationStore";

function getTodayInPrescott() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Phoenix",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());  
}

export default function StaffStations() {
  const [data, setData] = useState(getStationData);
  
  const [residentId, setResidentId] = useState("RES-001");
  const [stationId, setStationId] = useState("dishwashing");
  const [date, setDate] = useState(getTodayInPrescott);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

  const [newStationName, setNewStationName] = useState("");
  const [newStationLocation, setNewStationLocation] = useState("");

  const [error, setError] = useState("");

  useEffect(() => {
    return subscribeToStations(() => {
      setData(getStationData());  
    });
  }, []);

  function persist(updated) {
    saveStationData(updated);
    setData(updated);
  }

  function addAssignment(event) {
    event.preventDefault();
    setError("");

    if (endTime <= startTime) {
      setError("End time must be later than start time.");
      return;  
    }

    const hasConflict = data.assignments.some(
        (assignment) =>
            assignment.residentId === residentId &&
        assignment.date === date &&
        startTime < assignment.endTime &&
        endTime > assignment.startTime
    );

    if (hasConflict) {
      setError(
        "This resident already has a station at that time."
      );  
      return;
    }

    const assignment = {
      id: crypto.randomUUID(),
      residentId,
      stationId,
      date,
      startTime,
      endTime,
      status: "assigned",  
    };

    persist({
      ...data,
      assignments: [...data.assignments, assignment],
    });
  }

  function removeAssignment(id) {
    const remaining = data.assignments.filter(
      (assignment) => assignment.id !== id  
    );

    const reminders = { ...data.reminders };

    for (const key of Object.keys(reminders)) {
      if (key.endsWith(`:${id}`)) {
        delete reminders[key];
      }  
    }
    
    persist({
      ...data,
      assignments: remaining,
      reminders,  
    });
  }

  function addStation(event) {
    event.preventDefault();

    const name = newStationName.trim();
    const location = newStationLocation.trim();

    if (!name) return;

    const station = {
      id: crypto.randomUUID(),
      name,
      location: location || "Not specified",
      active: true,  
    };

    persist({
      ...data,
      stations: [...data.stations, station],  
    });

    setNewStationName("");
    setNewStationLocation("");
  }

  const sortedAssignments = [...data.assignments].sort(
    (a, b) => 
      a.date.localeCompare(b.date) ||
    a.startTime.localeCompare(b.startTime)  
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">
          Therapeutic Station Scheduler    
        </h1>  
        <p className="mt-2 text-gray-600">
          Manage station types and assign residents.  
        </p>
        <p className="mt-2 text-sm font-medium text-amber-700">
          DEMO ONLY - Changes are stored in browser only at this time.  
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">
            Assign a Resident  
          </h2>  

          <form onSubmit={addAssignment} className="space-y-4">
            <Field label="Resident">
              <select
                value={residentId}
                onChange={(e) => setResidentId(e.target.value)}
                className="w-full rounded-lg border p-3"
              >
                {demoResidents.map((resident) => (
                  <option key={resident.id} value={resident.id}>
                    {resident.name}
                  </option>  
                ))}  
              </select>  
            </Field>

            <Field label="Station">
              <select
                value={stationId}
                onChange={(e) => setStationId(e.target.value)}
                className="w-full rounded-lg border p-3"
              >
                {data.stations
                  .filter((station) => station.active)
                  .map((station) => (
                    <option key={station.id} value={station.id}>
                      {station.name}  
                    </option>
                  ))}
              </select>  
            </Field>

            <Field label="Date">
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border p-3"
              />  
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Start Time">
                <input 
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border p-3"
                />
              </Field>

              <Field label="End Time">
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-lg border p-3"
                />  
              </Field>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>  
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-semibold text-white"
            >
              <Plus size={18} />
              Add Assignment    
            </button>  
          </form>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">
            Add a Station Type  
          </h2>  

          <form onSubmit={addStation} className="space-y-4">
            <Field label="Station Name">
              <input
                required
                value={newStationName}
                onChange={(e) => setNewStationName(e.target.value)}
                placeholder="e.g. Laundry Room"
                className="w-full rounded-lg border p-3"
              />  
            </Field>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-semibold text-white"
            >
              <Plus size={18} />
              Add Station    
            </button>  
          </form>

          <h3 className="mt-6 font-bold">Available Stations</h3>

          <div className="mt-3 space-y-2">
            {data.stations.map((station) => (
              <div
                key={station.id}
                className="rounded-lg bg-gray-50 p-3"
              >
                <p className="font-medium">{station.name}</p>
                <p className="text-sm text-gray-500">
                  {station.location}    
                </p>
             </div>   
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">
          Scheduled Assignments  
        </h2>

        {sortedAssignments.length === 0 ? (
          <p className="text-gray-500">
            No assignments have been created yet.
          </p>  
        ) : (
          <div className="space-y-3">
            {sortedAssignments.map((assignment) => {
              const resident = demoResidents.find(
                (item) => item.id === assignment.residentId
              );
              
              const station = data.stations.find(
                (item) => item.id === assignment.stationId
              );

              return (
                <div
                  key={assignment.id}
                  className="flex items-center justify-between gap-4 rounded-xl border p-4"
                >
                  <div>
                    <p className="font-bold">
                      {resident?.name || "Unknown Resident"}    
                    </p>  
                    <p className="text-sm text-gray-600">
                      {station?.name || "Unknown Station"}
                    </p>
                    <p className="text-sm text-gray-500">
                      {assignment.date} · {assignment.startTime}
                      {" - "}
                      {assignment.endTime}  
                    </p>
                  </div>  

                  <button
                    type="button"
                    onClick={() => 
                      removeAssignment(assignment.id)  
                    }
                    aria-label={`Remove assignment for ${
                      resident?.name || "resident"    
                    }`}
                    className="rounded-lg p-2 text-red-700 hover:bg-red-50"
                   >
                     <Trash2 size={20} /> 
                   </button> 
                </div>
              );
            })}
          </div>  
        )}
      </section>
    </main>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block font-medium">{label}</span>
      {children}  
    </label>
  );  
}