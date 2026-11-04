
import { NavLink, Outlet } from "react-router-dom";
import { LogIn, IdCard } from "lucide-react";

import {
  House,
  UtensilsCrossed,
  ClipboardCheck,
  Bell,
  CalendarCheck,
  Monitor,
} from "lucide-react";

const links = [
  { label: "Home", path: "/", icon: House },
  { label: "Menu", path: "/menu", icon: UtensilsCrossed },
  { label: "Schedule", path: "/schedule", icon: ClipboardCheck },
  { label: "Stations", path: "/stations", icon: CalendarCheck },
  { label: "Alerts", path: "/notifications", icon: Bell },
  { label: "In/Out", path: "/attendance", icon: LogIn },
  { label: "My ID", path: "/my-badge", icon: IdCard },
];

function Navigation({ mobile = false }) {
  return links.map(({ label, path, icon: Icon }) => (
    <NavLink
      key={path}
      to={path}
      end={path === "/"}
      className={({ isActive }) =>
        `flex items-center rounded-lg px-2 py-2 ${
          mobile
            ? "flex-col gap-1 text-[11px]"
            : "gap-2 text-sm"
        } ${
          isActive
            ? mobile
              ? "text-navy font-bold"
              : "bg-navy-light text-white"
            : mobile
              ? "text-gray-500"
              : "text-gray-300 hover:text-white"
        }`
      }
    >
      <Icon size={mobile ? 22 : 18} />
      <span>{label}</span>
    </NavLink>
  ));
}

export default function ResidentLayout() {
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-xl font-bold">Veteran Hub</h1>
            <p className="text-xs text-gray-300">
              Resident Portal · Demonstration
            </p>
          </div>

          <nav
            aria-label="Resident navigation"
            className="hidden gap-2 md:flex"
          >
            <Navigation />
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="mx-auto max-w-5xl px-4 py-6 text-center">
        <NavLink
          to="/staff"
          className="inline-flex items-center gap-2 text-sm text-gray-600 underline"
        >
          <Monitor size={16} />
          Open Staff Demo
        </NavLink>
      </footer>

      <nav
        aria-label="Mobile resident navigation"
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t bg-white px-1 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lg md:hidden"
      >
        <Navigation mobile />
      </nav>
    </div>
  );
}
