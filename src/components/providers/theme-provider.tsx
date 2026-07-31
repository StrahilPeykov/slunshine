"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "day" | "night";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("night");

  useEffect(() => {
    const themeFromAttribute = document.documentElement.getAttribute("data-theme");
    const savedTheme = localStorage.getItem("theme");
    const initialTheme =
      themeFromAttribute === "day" || themeFromAttribute === "night"
        ? themeFromAttribute
        : savedTheme === "day" || savedTheme === "night"
          ? savedTheme
          : "night";

    const frame = window.requestAnimationFrame(() => {
      setTheme(initialTheme);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "day" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  };

  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
