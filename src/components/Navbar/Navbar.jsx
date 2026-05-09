import React from "react";
import { HiOutlineShoppingBag, HiOutlineSparkles } from "react-icons/hi";
import DarkMode from "./DarkMode";

const navItems = [
  { label: "New Drop", href: "#products" },
  { label: "Collections", href: "#products" },
  { label: "Best Sellers", href: "#products" },
  { label: "Stories", href: "#stories" },
];

const Navbar = ({ darkMode, setDarkMode, handleOrderPopup }) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="glass-panel container flex items-center justify-between rounded-full px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-lg font-bold text-white shadow-lg shadow-orange-500/30">
            S
          </div>
          <div>
            <p className="text-lg font-bold tracking-wide dark:text-white">Shopsy</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Motion Store
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-orange-500 dark:text-slate-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <DarkMode darkMode={darkMode} setDarkMode={setDarkMode} />
          <button
            type="button"
            className="hidden items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-orange-500 md:inline-flex dark:bg-white dark:text-slate-900"
            onClick={handleOrderPopup}
          >
            <HiOutlineSparkles className="text-base" />
            Order Now
          </button>
          <button
            type="button"
            onClick={handleOrderPopup}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/30 transition duration-300 hover:scale-110"
            aria-label="Open order modal"
          >
            <HiOutlineShoppingBag className="text-lg" />
            <span className="absolute -right-1 -top-1 rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
