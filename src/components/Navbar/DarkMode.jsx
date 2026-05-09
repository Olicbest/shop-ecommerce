import React from "react";
import { HiMoon, HiSun } from "react-icons/hi";

const DarkMode = ({ darkMode, setDarkMode }) => {
  return (
    <button
      type="button"
      onClick={() => setDarkMode(!darkMode)}
      className="glass-panel inline-flex h-11 w-11 items-center justify-center rounded-full text-lg text-slate-700 transition duration-300 hover:scale-110 dark:text-white"
      aria-label="Toggle dark mode"
    >
      {darkMode ? <HiSun /> : <HiMoon />}
    </button>
  );
};

export default DarkMode;
