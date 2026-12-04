
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "veteranHubTheme";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (["light", "dark", "system"].includes(saved)) {
      return saved;
    }
  } catch {
    // Storage may be unavailable.
  }

  return "system";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    function applyTheme() {
      const isDark =
        theme === "dark" ||
        (theme === "system" && media.matches);

      document.documentElement.classList.toggle(
        "dark",
        isDark
      );
    }

    applyTheme();

    media.addEventListener("change", applyTheme);

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme selection still works temporarily.
    }

    return () => {
      media.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("ThemeProvider is missing");
  }

  return context;
}
