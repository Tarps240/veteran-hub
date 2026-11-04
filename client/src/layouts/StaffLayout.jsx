
import { NavLink, Outlet } from "react-router-dom";
import { Users } from "lucide-react";

import {
  LayoutDashboard,
  CalendarCheck,
  House,
} from "lucide-react";

export default function StaffLayout() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
      isActive
        ? "bg-navy-light text-white"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div>
            <h1 className="text-xl font-bold">Veteran Hub</h1>
            <p className="text-xs text-gray-300">
              Staff Portal · Demonstration
            </p>
          </div>

          <nav
            aria-label="Staff navigation"
            className="flex flex-wrap gap-2"
          >
            <NavLink to="/staff" end className={linkClass}>
              <LayoutDashboard size={18} />
              Dashboard
            </NavLink>

            <NavLink
              to="/staff/stations"
              className={linkClass}
            >
              <CalendarCheck size={18} />
              Stations
            </NavLink>

            <NavLink to="/staff/attendance" className={linkClass}>
              <Users size={18} />
              Attendance
            </NavLink>

            <NavLink to="/" className={linkClass}>
              <House size={18} />
              Resident View
            </NavLink>
          </nav>
        </div>
      </header>

      <Outlet />
    </div>
  );
}
