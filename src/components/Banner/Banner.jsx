import React from "react";
import { HiArrowRight } from "react-icons/hi";

const Banner = ({ data, handleOrderPopup, reverse = false }) => {
  return (
    <section className="section-shell">
      <div
        data-aos="zoom-in-up"
        className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-r ${data.bgColor} p-8 text-white shadow-[0_25px_80px_rgba(15,23,42,0.22)] md:p-12`}
      >
        <div className="absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-white/30" />
        <div className="absolute -right-4 top-8 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
        <div className={`grid items-center gap-10 ${reverse ? "md:grid-cols-[1.1fr_0.9fr]" : "md:grid-cols-[0.9fr_1.1fr]"}`}>
          <div className={reverse ? "md:order-2" : ""}>
            <p className="section-label !bg-white/15 !text-white/80">{data.discount}</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">{data.title2}</h2>
            <p className="mt-3 text-lg font-medium text-white/85">{data.title3}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">{data.title4}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleOrderPopup}
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 dark:bg-white dark:text-slate-950"
              >
                Shop Offer
                <HiArrowRight />
              </button>
              <span className="text-sm font-semibold uppercase tracking-[0.26em] text-white/70">
                {data.date}
              </span>
            </div>
          </div>
          <div className={reverse ? "md:order-1" : ""}>
            <img
              src={data.image}
              alt={data.title}
              className="float-gentle mx-auto max-h-[320px] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
