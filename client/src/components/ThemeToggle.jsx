
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const themes = [
  { id: "light", Icon: Sun, label: "Light" },
  { id: "dark", Icon: Moon, label: "Dark" },
  { id: "system", Icon: Monitor, label: "System" },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900"
    >
      {themes.map(({ id, Icon, label }) => (
        <button
          key={id}
          type="button"
          title={`${label} theme`}
          aria-label={`${label} theme`}
          aria-pressed={theme === id}
          onClick={() => setTheme(id)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
            theme === id
              ? "bg-navy text-white dark:bg-slate-700"
              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          <Icon size={19} />
        </button>
      ))}
    </div>
  );
}
