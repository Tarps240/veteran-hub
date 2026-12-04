
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { demoResidents } from "../../data/demoStations";

import {
  getStationData,
  saveStationData,
  subscribeToStations,
} from "../../services/stationStore";

function getTodayInPrescott() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Phoenix",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

const inputClass =
  "w-full min-w-0 rounded-lg border border-slate-300 " +
  "bg-white p-3 text-slate-900 " +
  "focus:outline-none focus:ring-2 focus:ring-blue-500 " +
  "dark:border-slate-600 dark:bg-slate-800 " +
  "dark:text-slate-100 dark:focus:ring-blue-400";

const panelClass =
  "min-w-0 rounded-2xl border border-slate-200 " +
  "bg-white p-5 shadow-sm " +
  "dark:border-slate-700 dark:bg-slate-900 sm:p-6";

const primaryButtonClass =
  "flex min-h-11 w-full items-center justify-center gap-2 " +
  "rounded-xl bg-navy px-4 py-3 font-semibold text-white " +
  "transition-colors hover:bg-navy-light " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-blue-500";

export default function StaffStations() {
  const [data, setData] = useState(getStationData);

  const [residentId, setResidentId] = useState("RES-001");
  const [stationId, setStationId] = useState("dishwashing");
  const [date, setDate] = useState(getTodayInPrescott);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

  const [newStationName, setNewStationName] = useState("");
  const [newStationLocation, setNewStationLocation] =
    useState("");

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
    <main className="mx-auto w-full max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Therapeutic Station Scheduler
        </h1>

        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Manage station types and assign residents.
        </p>

        <p className="mt-2 text-sm font-medium text-amber-700 dark:text-amber-400">
          DEMO ONLY — Changes are stored in the browser.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className={panelClass}>
          <h2 className="mb-4 text-xl font-bold">
            Assign a Resident
          </h2>

          <form onSubmit={addAssignment} className="space-y-4">
            <Field label="Resident">
              <select
                required
                value={residentId}
                onChange={(e) => setResidentId(e.target.value)}
                className={inputClass}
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
                required
                value={stationId}
                onChange={(e) => setStationId(e.target.value)}
                className={inputClass}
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
                className={inputClass}
              />
            </Field>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Start Time">
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="End Time">
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-red-700 dark:text-red-400"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className={primaryButtonClass}
            >
              <Plus size={18} />
              Add Assignment
            </button>
          </form>
        </section>

        <section className={panelClass}>
          <h2 className="mb-4 text-xl font-bold">
            Add a Station Type
          </h2>

          <form onSubmit={addStation} className="space-y-4">
            <Field label="Station Name">
              <input
                type="text"
                required
                value={newStationName}
                onChange={(e) =>
                  setNewStationName(e.target.value)
                }
                placeholder="e.g. Laundry Room"
                className={inputClass}
              />
            </Field>

            <Field label="Location">
              <input
                type="text"
                value={newStationLocation}
                onChange={(e) =>
                  setNewStationLocation(e.target.value)
                }
                placeholder="e.g. Building A, Ground Floor"
                className={inputClass}
              />
            </Field>

            <button
              type="submit"
              className={primaryButtonClass}
            >
              <Plus size={18} />
              Add Station
            </button>
          </form>

          <h3 className="mt-6 font-bold">
            Available Stations
          </h3>

          <div className="mt-3 space-y-2">
            {data.stations.map((station) => (
              <div
                key={station.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800"
              >
                <p className="font-medium">{station.name}</p>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {station.location}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={`${panelClass} mt-6`}>
        <h2 className="mb-4 text-xl font-bold">
          Scheduled Assignments
        </h2>

        {sortedAssignments.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">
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
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">
                      {resident?.name || "Unknown Resident"}
                    </p>

                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {station?.name || "Unknown Station"}
                    </p>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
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
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-500 dark:text-red-400 dark:hover:bg-red-950"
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
    <label className="block min-w-0">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
      {children}
    </label>
  );
}