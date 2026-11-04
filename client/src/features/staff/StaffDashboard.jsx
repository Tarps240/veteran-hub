
import { Link } from "react-router-dom";
import { CalendarCheck, Users, Bus, ClipboardList } from "lucide-react";

const modules = [
  {
    title: "Therapeutic Stations",
    description: "Assign residents and manage station types.",
    icon: CalendarCheck,
    path: "/staff/stations",
    active: true,
  },
  {
    title: "Resident Attendance",
    description: "Monitor check-in and check-out status.",
    icon: Users,
    path: "/staff/attendance",
    active: true,
  },
  {
    title: "Shuttle Scheduling",
    description: "Manage transportation requests.",
    icon: Bus,
    active: false,
  },
  {
    title: "Appointments",
    description: "Manage meetings and classes.",
    icon: ClipboardList,
    active: false,
  },
];

export default function StaffDashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-3xl font-bold">Staff Dashboard</h1>

      <p className="mt-2 text-gray-600">
        Manage resident services and facility operations.
      </p>

      <p className="mt-2 text-sm font-medium text-amber-700">
        DEMO ONLY — No live facility data.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {modules.map((module) => {
          const Icon = module.icon;

          const content = (
            <>
              <Icon className="text-accent" size={30} />

              <h2 className="mt-3 text-xl font-bold">
                {module.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {module.description}
              </p>

              <p className="mt-4 text-sm font-semibold">
                {module.active
                  ? "Open Module →"
                  : "Coming Soon"}
              </p>
            </>
          );

          return module.active ? (
            <Link
              key={module.title}
              to={module.path}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {content}
            </Link>
          ) : (
            <div
              key={module.title}
              className="rounded-2xl bg-white p-6 opacity-70 shadow-sm"
            >
              {content}
            </div>
          );
        })}
      </div>
    </main>
  );
}
