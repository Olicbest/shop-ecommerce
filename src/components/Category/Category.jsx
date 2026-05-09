import React from "react";
import Heading from "../Shared/Heading";

import watch from "../../assets/category/watch.png";
import gaming from "../../assets/category/gaming.png";
import speaker from "../../assets/category/speaker.png";

const categories = [
  {
    title: "Smart Watches",
    text: "Precision meets fashion in kinetic everyday wear.",
    image: watch,
    accent: "from-pink-500 to-orange-400",
  },
  {
    title: "Gaming Setup",
    text: "Sharper control, deeper color, and immersive power.",
    image: gaming,
    accent: "from-sky-500 to-indigo-500",
  },
  {
    title: "Speaker Style",
    text: "Room-filling sound with sculptural visual appeal.",
    image: speaker,
    accent: "from-emerald-400 to-teal-500",
  },
];

const Category = () => {
  return (
    <section className="section-shell">
      <div data-aos="fade-up">
        <Heading
          title="Featured Categories"
          subtitle="Animated surfaces, richer gradients, and stronger hierarchy make each collection feel more premium."
        />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((item, index) => (
          <div
            key={item.title}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="hover-lift relative overflow-hidden rounded-[2rem] p-[1px]"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80`} />
            <div className="relative flex h-full flex-col justify-between rounded-[2rem] bg-slate-950/90 p-8 text-white">
              <div>
                <p className="section-label !mb-5 !bg-white/10 !text-white/70">
                  Curated pick
                </p>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-slate-300">
                  {item.text}
                </p>
              </div>
              <img
                src={item.image}
                alt={item.title}
                className="float-gentle mt-6 h-48 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
