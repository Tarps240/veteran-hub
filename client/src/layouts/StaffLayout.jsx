
import { NavLink, Outlet } from "react-router-dom";

import {
  Users,
  LayoutDashboard,
  CalendarCheck,
  House,
} from "lucide-react";

import ThemeToggle from "../components/ThemeToggle";
import ApiStatus from "../components/ApiStatus";
import PortalBrand from "../components/PortalBrand";

// Staff navigation links
const staffLinks = [
  {
    label: "Dashboard",
    path: "/staff",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Stations",
    path: "/staff/stations",
    icon: CalendarCheck,
  },
  {
    label: "Attendance",
    path: "/staff/attendance",
    icon: Users,
  },
  {
    label: "Resident View",
    path: "/",
    icon: House,
    end: true,
  },
];

export default function StaffLayout() {
  return (
    <div className="min-h-screen bg-background text-slate-900 dark:bg-slate-950 dark:text-slate-100">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">

        {/* Branding and theme controls */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">

          <div className="min-w-0">
            <PortalBrand portal="Staff" />

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Staff Portal · Demonstration
            </p>

            <div className="mt-2">
              <ApiStatus />
            </div>
          </div>

          {/* Light / Dark / System */}
          <ThemeToggle />

        </div>

        {/* Staff navigation */}
        <div className="bg-navy">
          <nav
            aria-label="Staff navigation"
            className="mx-auto grid max-w-6xl grid-cols-2 gap-2 px-4 py-3 sm:flex sm:flex-wrap sm:items-center"
          >
            {staffLinks.map(
              ({ label, path, icon: Icon, end }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:justify-start ${
                      isActive
                        ? "bg-navy-light text-white"
                        : "text-slate-300 hover:bg-navy-light hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              )
            )}
          </nav>
        </div>

      </header>

      {/* Staff page content */}
      <Outlet />

    </div>
  );
}
