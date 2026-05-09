import React from "react";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="container pb-10 pt-6">
      <div className="glass-panel rounded-[2rem] px-6 py-10 md:px-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <p className="text-2xl font-bold dark:text-white">Shopsy</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-300">
              A refreshed ecommerce experience with stronger visual hierarchy, richer interaction,
              and motion that helps the project feel finished.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-300">
              <p className="flex items-center gap-2">
                <HiOutlineMail />
                hello@shopsy.store
              </p>
              <p className="flex items-center gap-2">
                <HiOutlinePhone />
                +234 800 000 0000
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Visit
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-300">
              Built for a brighter product showcase with animated sections and modern surfaces.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
