import React from "react";
import { HiOutlineX } from "react-icons/hi";

const Popup = ({ orderPopup, handleOrderPopup }) => {
  if (!orderPopup) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-md rounded-[2rem] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Quick Order
            </p>
            <h3 className="mt-2 text-2xl font-bold dark:text-white">Let’s reserve your item</h3>
          </div>
          <button
            type="button"
            onClick={handleOrderPopup}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-700 transition hover:scale-110 dark:bg-white/10 dark:text-white"
          >
            <HiOutlineX />
          </button>
        </div>
        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 dark:border-white/10 dark:bg-white/5"
          />
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 dark:border-white/10 dark:bg-white/5"
          />
          <textarea
            rows="4"
            placeholder="Tell us what you want to order"
            className="w-full rounded-[1.4rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 dark:border-white/10 dark:bg-white/5"
          />
          <button
            type="button"
            onClick={handleOrderPopup}
            className="w-full rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-sky-500 px-5 py-3 font-semibold text-white transition duration-300 hover:scale-[1.02]"
          >
            Send Order Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default Popup;
