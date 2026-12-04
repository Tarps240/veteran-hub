
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  Users,
  Bus,
  ClipboardList,
  ArrowRight,
} from "lucide-react";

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
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Staff Dashboard
        </h1>

        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Manage resident services and facility operations.
        </p>

        <p className="mt-3 text-sm font-semibold text-amber-700 dark:text-amber-400">
          DEMO ONLY — No live facility data.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((module) => {
          const Icon = module.icon;

          const cardClasses = `
            group flex h-full flex-col rounded-2xl
            border border-slate-200 bg-white p-5
            shadow-sm transition-all
            dark:border-slate-700 dark:bg-slate-900
            sm:p-6
          `;

          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                  <Icon
                    size={26}
                    className="text-navy dark:text-accent"
                  />
                </div>

                {!module.active && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Coming Soon
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                {module.title}
              </h2>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {module.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
                {module.active ? (
                  <>
                    <span className="text-navy dark:text-accent">
                      Open Module
                    </span>
                    <ArrowRight
                      size={17}
                      className="text-navy transition-transform group-hover:translate-x-1 dark:text-accent"
                    />
                  </>
                ) : (
                  <span className="text-slate-500 dark:text-slate-400">
                    Not yet available
                  </span>
                )}
              </div>
            </>
          );

          return module.active ? (
            <Link
              key={module.title}
              to={module.path}
              className={`${cardClasses} hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:border-slate-500`}
            >
              {content}
            </Link>
          ) : (
            <div
              key={module.title}
              aria-disabled="true"
              className={`${cardClasses} opacity-75`}
            >
              {content}
            </div>
          );
        })}
      </div>
    </main>
  );
}
