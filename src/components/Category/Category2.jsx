import React from "react";

import macbook from "../../assets/category/macbook.png";
import earphone from "../../assets/category/earphone.png";
import vr from "../../assets/category/vr.png";
import smartwatch from "../../assets/category/smartwatch2-removebg-preview.png";

const items = [
  { title: "Macbook Pro", image: macbook },
  { title: "Studio Earbuds", image: earphone },
  { title: "VR Headset", image: vr },
  { title: "Sport Smartwatch", image: smartwatch },
];

const Category2 = () => {
  return (
    <section className="container pb-8">
      <div className="grid gap-5 md:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.title}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
            className="glass-panel hover-lift shine-card relative overflow-hidden rounded-[1.8rem] p-6"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-400 via-pink-500 to-sky-500" />
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">
              Trending gear
            </p>
            <h3 className="mt-2 text-xl font-bold dark:text-white">{item.title}</h3>
            <img
              src={item.image}
              alt={item.title}
              className="mx-auto mt-6 h-36 object-contain transition duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category2;
