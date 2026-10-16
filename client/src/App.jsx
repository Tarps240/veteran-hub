
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  House,
  UtensilsCrossed,
  ClipboardCheck,
  Bell,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Cafeteria from "./pages/Cafeteria";
import Schedule from "./pages/Schedule";
import Notifications from "./pages/Notifications";

const links = [
  { label: "Home", path: "/", icon: House },
  { label: "Menu", path: "/menu", icon: UtensilsCrossed },
  { label: "Schedule", path: "/schedule", icon: ClipboardCheck },
  { label: "Alerts", path: "/notifications", icon: Bell },
];

function NavItems({ mobile = false }) {
  return links.map(({ label, path, icon: Icon }) => (
    <NavLink
      key={path}
      to={path}
      end={path === "/"}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-lg px-3 py-2 ${
          mobile ? "flex-col gap-1 text-xs" : "text-sm"
        } ${
          isActive
            ? mobile
              ? "text-accent"
              : "bg-navy-light text-white"
            : mobile
              ? "text-gray-500"
              : "text-gray-300 hover:text-white"
        }`
      }
    >
      <Icon size={mobile ? 23 : 18} />
      <span>{label}</span>
    </NavLink>
  ));
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <header className="bg-navy text-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <div>
              <h1 className="text-xl font-bold">
                Veteran Hub
              </h1>
              <p className="text-xs text-gray-300">
                Prescott, Arizona
              </p>
            </div>

            <nav
              aria-label="Main navigation"
              className="hidden gap-2 md:flex"
            >
              <NavItems />
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/menu" element={<Cafeteria />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route
            path="/notifications"
            element={<Notifications />}
          />
        </Routes>

        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t bg-white p-2 shadow-lg md:hidden"
        >
          <NavItems mobile />
        </nav>
      </div>
    </BrowserRouter>
  );
}
