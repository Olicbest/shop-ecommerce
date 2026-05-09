import React from "react";
import { HiOutlineCube, HiOutlineLightningBolt, HiOutlineShieldCheck } from "react-icons/hi";

const services = [
  {
    title: "Fast Motion UI",
    text: "Polished transitions and animated depth make every section feel active.",
    icon: HiOutlineLightningBolt,
  },
  {
    title: "Premium Product Story",
    text: "Cards, banners, and promotions now look like a real storefront campaign.",
    icon: HiOutlineCube,
  },
  {
    title: "Trustworthy Checkout",
    text: "Clear calls to action and a proper popup keep the path to order smooth.",
    icon: HiOutlineShieldCheck,
  },
];

const Services = () => {
  return (
    <section className="section-shell">
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="glass-panel hover-lift rounded-[1.8rem] p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 text-2xl text-white shadow-lg shadow-orange-500/30">
                <Icon />
              </div>
              <h3 className="mt-6 text-xl font-bold dark:text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
