
import { useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  UserRoundX,
  Search,
  Clock,
  ShieldAlert,
} from "lucide-react";

import {
  getAttendanceData,
  getResidentStatus,
  subscribeToAttendance,
} from "../../services/attendanceStore";

const filterOptions = [
  { value: "all", label: "All Residents" },
  { value: "in", label: "Checked In" },
  { value: "out", label: "Checked Out" },
];

export default function StaffAttendance() {
  const [data, setData] = useState(getAttendanceData);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    return subscribeToAttendance(() => {
      setData(getAttendanceData());
    });
  }, []);

  const residents = data.residents.map((resident) => {
    const status = getResidentStatus(data, resident.id);

    const latestEvent = data.events
      .filter((event) => event.residentId === resident.id)
      .reduce((latest, event) => {
        if (!latest) return event;

        if (!event.timestamp) return latest;
        if (!latest.timestamp) return event;

        return new Date(event.timestamp) > new Date(latest.timestamp)
          ? event
          : latest;
      }, null);

     return {
       ...resident,
       status,
       latestEvent,
     }; 
  });

  const checkedIn = residents.filter(
    (resident) => resident.status === "in"
  ).length;

  const checkedOut = residents.filter(
    (resident) => resident.status === "out"
  ).length;

  const filtered = residents.filter((resident) => {
    const matchesFilter =
    filter === "all" || resident.status === filter;

    const searchTerm = search.trim().toLowerCase();

    const matchesSearch = 
      resident.name.toLowerCase().includes(searchTerm) ||
      resident.room?.toLowerCase().includes(searchTerm) ||
      resident.id.toLowerCase().includes(searchTerm);

    return matchesFilter && matchesSearch;
  });

  function formatTimestamp(timestamp) {
    if (!timestamp) return "No recorded activity";

    return new Date(timestamp).toLocaleString("en-US", {
      timeZone: "America/Phoenix",
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 text-slate-900 dark:text-slate-100 sm:py-8">
      {/* Page Heading */}
      <header>
        <h1 className="text-2xl font-bold text-navy dark:text-white sm:text-3xl">
          Resident Attendance
        </h1>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          View resident-reported check-in and check-out status.
        </p>

        <div className="mt-3 flex items-start gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
          <ShieldAlert size={18} className="mt-0.5 shrink-0" />
          <span>
            DEMO ONLY - Fictional data. This is not verified facility occupancy or an official attendance record.
          </span>
        </div>
      </header>

      {/* Summary Cards */}
      <section
        aria-label="Attendance summary"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        <Summary
          title="Total Residents"
          value={residents.length}
          icon={Users}
        />

        <Summary
          title="Checked In"
          value={checkedIn}
          icon={UserCheck}
          color="green"
        />

        <Summary
          title="Checked Out"
          value={checkedOut}
          icon={UserRoundX}
          color="amber"
        />
      </section>  

      {/* Resident Status */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-navy dark:text-white">
            Resident Status
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search Residents of filter by their reported status.
          </p>
        </div>

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter attendance status"
          className="mb-4 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap"
        >
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              aria-pressed={filter === option.value}
              className={`min-h-11 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                                    filter === option.value
                                      ? "bg-navy text-white"
                                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"

               }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search
            size={19}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search residents by name, room, or ID"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by resident, room, or ID..."
            className="min-h-11 w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-blue-400"
          />
        </div>

        <p
          className="mb-4 text-sm text-slate-500 dark:text-slate-400"
          aria-live="polite"
        >
          Showing {filtered.length} of {residents.length} residents
        </p>

        {/* Responsive Resident List */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 px-4 py-10 text-center dark:border-slate-700">
            <Users
              size={30}
              className="mx-auto text-slate-400"
              aria-hidden="true"
            />

            <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
              No matching residents found
            </p>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try changing the search paramaters or selecting another filter.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="space-y-3 md:hidden">
              {filtered.map((resident) => (
                <article
                  key={resident.id}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {resident.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Room {resident.room || "Not assigned"}
                      </p>

                      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                        ID: {resident.id}
                      </p>
                    </div>

                    <StatusBadge status={resident.status} />
                  </div>

                  <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <Clock size={15} className="mt-0.5 shrink-0" />
                    <span>
                      {formatTimestamp(
                        resident.latestEvent?.timestamp
                      )}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800">
                    <th scope="col" className="p-3 font-semibold">
                      Resident
                    </th>

                    <th scope="col" className="p-3 font-semibold">
                      Room
                    </th>

                    <th scope="col" className="p-3 font-semibold">
                      Status
                    </th>

                    <th scope="col" className="p-3 font-semibold">
                      Last Activity
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map((resident) => (
                    <tr
                      key={resident.id}
                      className="border-b border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      <td className="p-3">
                        <p className="font-medium text-slate-900 dark:text-white">
                          {resident.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {resident.id}
                        </p>
                      </td>

                      <td className="p-3 text-slate-600 dark:text-slate-300">
                        {resident.room || "Not assigned"}
                      </td>

                      <td className="p-3">
                        <StatusBadge status={resident.status} />
                      </td>

                      <td className="p-3 text-slate-500 dark:text-slate-400">
                        {formatTimestamp(
                          resident.latestEvent?.timestamp
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          Times are displayed in Arizona time (America/Phoenix).
        </p>
      </section>
    </main>
  );
}

function Summary({ title, value, icon: Icon, color = "navy" }) {
  const iconColors = {
    navy: "text-navy dark:text-accent",
    green: "text-green-700 dark:text-green-400",
    amber: "text-amber-700 dark:text-amber-400",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
      <div className="mb-3 inline-flex rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
        <Icon
          size={24}
          className={iconColors[color]}
          aria-hidden="true"
        />
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>

      <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  let label = "Unknown";

  let colors = 
    "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200";

  if (status === "in") {
    label = "Checked In";
    colors = 
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
  } else if (status === "out") {
    label = "Checked Out";
    colors = 
      "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
  }

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${colors}`}
    >
      {label}
    </span>
  );
}