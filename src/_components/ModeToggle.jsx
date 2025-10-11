// ModeToggle.jsx
import React from "react";
import { useTheme } from "./theme-provider";
import { Sun, Moon } from "lucide-react";

export const ModeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center w-8 h-8 rounded-full 
                 bg-gray-200 dark:bg-gray-700 
                 hover:bg-gray-300 dark:hover:bg-gray-600
                 transition-all duration-200 ease-in-out
                 focus:outline-none focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500
                 active:scale-95"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <Sun size={16} className="text-yellow-500" />
      ) : (
        <Moon size={16} className="text-slate-600 dark:text-slate-300" />
      )}
    </button>
  );
};
