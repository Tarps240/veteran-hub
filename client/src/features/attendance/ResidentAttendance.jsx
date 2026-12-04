
import { useEffect, useState } from "react";
import { LogIn, LogOut, Clock, ShieldCheck } from "lucide-react";

import {
  DEMO_RESIDENT_ID,
  getAttendanceData,
  getResidentStatus,
  updateAttendance,
  subscribeToAttendance,
} from "../../services/attendanceStore";

export default function ResidentAttendance() {
  const [data, setData] = useState(getAttendanceData);

  useEffect(() => {
    return subscribeToAttendance(() => {
      setData(getAttendanceData());
    });
  }, []);

  const resident = data.residents.find(
    (r) => r.id === DEMO_RESIDENT_ID
  );

  const status = getResidentStatus(data, DEMO_RESIDENT_ID);

  const history = data.events
    .filter((event) => event.residentId === DEMO_RESIDENT_ID)
    .slice()
    .reverse()
    .slice(0, 8);

  function changeStatus(nextStatus) {
    updateAttendance(DEMO_RESIDENT_ID, nextStatus);
  }

  const statusLabel =
    status === "in"
      ? "Checked In"
      : status === "out"
        ? "Checked Out"
        : "Unknown";

  const statusColor =
    status === "in"
      ? "text-green-700 dark:text-green-400"
      : status === "out"
        ? "text-amber-700 dark:text-amber-400"
        : "text-slate-600 dark:text-slate-300";

  const statusBackground =
    status === "in"
      ? "bg-green-50 dark:bg-green-950/40"
      : status === "out"
        ? "bg-amber-50 dark:bg-amber-950/40"
        : "bg-slate-100 dark:bg-slate-800";

  function formatTimestamp(timestamp) {
    if (!timestamp) return "Initial demo status";

    return new Date(timestamp).toLocaleString("en-US", {
      timeZone: "America/Phoenix",
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">
          Facility Check-In / Out
        </h1>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 sm:text-base">
          Record your departure when leaving the facility and check in
          when you return.
        </p>

        <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
          <ShieldCheck size={17} />
          <span>
            DEMO — {resident?.name ?? "Demo Resident"}. Status is
            self-reported.
          </span>
        </div>
      </div>

      {/* Current Status */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7">
        <div className="text-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Your Current Status
          </p>

          <div
            className={`mx-auto mt-4 inline-flex items-center rounded-full px-5 py-2 ${statusBackground}`}
          >
            <span className={`text-2xl font-bold ${statusColor}`}>
              {statusLabel}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            {status === "in"
              ? "You are currently marked as being at the facility."
              : status === "out"
                ? "You are currently marked as away from the facility."
                : "No check-in or check-out status is currently available."}
          </p>
        </div>

        {/* Check In / Check Out Buttons */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={status === "out"}
            onClick={() => changeStatus("out")}
            className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-navy px-5 py-4 font-semibold text-white transition hover:bg-navy-light focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus:ring-offset-slate-900"
          >
            <LogOut size={21} />
            Check Out
          </button>

          <button
            type="button"
            disabled={status === "in"}
            onClick={() => changeStatus("in")}
            className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-green-700 px-5 py-4 font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus:ring-offset-slate-900"
          >
            <LogIn size={21} />
            Check In
          </button>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy dark:text-white sm:text-xl">
          <Clock size={22} />
          Recent Activity
        </h2>

        {history.length === 0 ? (
          <p className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            No check-in or check-out activity has been recorded yet.
          </p>
        ) : (
          <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-700">
            {history.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`rounded-full p-2 ${
                      event.status === "in"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                    }`}
                  >
                    {event.status === "in" ? (
                      <LogIn size={18} />
                    ) : (
                      <LogOut size={18} />
                    )}
                  </div>

                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {event.status === "in"
                      ? "Checked In"
                      : "Checked Out"}
                  </span>
                </div>

                <span className="text-sm text-slate-500 dark:text-slate-400 sm:text-right">
                  {formatTimestamp(event.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          Times are displayed in Arizona time (America/Phoenix).
        </p>
      </section>
    </main>
  );
}
