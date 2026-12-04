
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import {
  House,
  UtensilsCrossed,
  ClipboardCheck,
  Bell,
  CalendarCheck,
  LogIn,
  IdCard,
  Monitor,
  Bus,
  Menu as MenuIcon,
  X,
} from "lucide-react";

import ThemeToggle from "../components/ThemeToggle";
import PortalBrand from "../components/PortalBrand";

const links = [
  { label: "Home", path: "/", icon: House },
  { label: "Menu", path: "/menu", icon: UtensilsCrossed },
  { label: "Schedule", path: "/schedule", icon: ClipboardCheck },
  { label: "Stations", path: "/stations", icon: CalendarCheck },
  { label: "Alerts", path: "/notifications", icon: Bell },
  { label: "In/Out", path: "/attendance", icon: LogIn },
  { label: "My ID", path: "/my-badge", icon: IdCard },
  { label: "Transport", path: "/transportation", icon: Bus },
];

const mobileLinks = links.filter((link) =>
  ["/", "/schedule", "/stations", "/attendance"].includes(
    link.path
  )
);

const moreLinks = links.filter(
  (link) =>
    !mobileLinks.some((mobile) => mobile.path === link.path)
);

function Navigation({ items, mobile = false, onNavigate }) {
  return items.map(({ label, path, icon: Icon }) => (
    <NavLink
      key={path}
      to={path}
      end={path === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center rounded-lg px-2 py-2 transition-colors ${
          mobile
            ? "flex-col gap-1 text-[11px]"
            : "gap-2 text-sm"
        } ${
          isActive
            ? mobile
              ? "font-bold text-navy dark:text-accent"
              : "bg-navy-light text-white"
            : mobile
              ? "text-slate-600 dark:text-slate-300"
              : "text-slate-300 hover:text-white"
        }`
      }
    >
      <Icon size={mobile ? 21 : 18} />
      <span>{label}</span>
    </NavLink>
  ));
}

export default function ResidentLayout() {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:pb-0">
      <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <PortalBrand portal="Resident" />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Resident Portal · Demonstration
              </p>
            </div>

            <ThemeToggle />
          </div>
        </div>

        <div className="hidden bg-navy md:block">
          <nav
            aria-label="Resident navigation"
            className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2"
          >
            <Navigation items={links} />
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="mx-auto max-w-6xl px-4 py-6 text-center">
        <NavLink
          to="/staff"
          className="inline-flex items-center gap-2 text-sm text-slate-600 underline dark:text-slate-300"
        >
          <Monitor size={16} />
          Open Staff Demo
        </NavLink>
      </footer>

      {moreOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMoreOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="absolute bottom-20 left-3 right-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-2 flex items-center justify-between px-2">
              <h2 className="font-semibold">More options</h2>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMoreOpen(false)}
                className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Navigation
                items={moreLinks}
                onNavigate={() => setMoreOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile resident navigation"
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white px-1 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lg dark:border-slate-700 dark:bg-slate-900 md:hidden"
      >
        <Navigation items={mobileLinks} mobile />

        <button
          type="button"
          aria-expanded={moreOpen}
          aria-label="More navigation options"
          onClick={() => setMoreOpen((open) => !open)}
          className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] text-slate-600 dark:text-slate-300"
        >
          {moreOpen ? <X size={21} /> : <MenuIcon size={21} />}
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
