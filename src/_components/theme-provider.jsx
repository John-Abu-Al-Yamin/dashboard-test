// _components/theme-provider.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * Theme Provider Component
 * 
 * Provides dark/light mode functionality with:
 * - Local storage persistence
 * - Automatic CSS class management on document element
 * - React Context for component access
 * 
 * Usage:
 * - Wrap your app with <ThemeProvider>
 * - Use useTheme() hook in components to access theme state
 * - Theme automatically persists across browser sessions
 */
const ThemeContext = createContext();

// Provider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // نجيب الثيم المخزن في localStorage أو نستخدم light كافتراضي
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark"); // هنا نطبق على html
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook سهل لاستخدام الثيم
export const useTheme = () => useContext(ThemeContext);
