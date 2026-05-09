import React from "react";
import Slider from "react-slick";
import { HiArrowRight, HiPlay } from "react-icons/hi";

import headphone from "../../assets/hero/headphone.png";
import watch from "../../assets/hero/watch.png";

const heroSlides = [
  {
    id: 1,
    tag: "Immersive audio",
    title: "Gear that makes every scroll feel electric.",
    description:
      "Shopsy blends premium gadgets, stylish accessories, and punchy visuals into a storefront that feels alive.",
    image: headphone,
    accent: "from-orange-500 via-pink-500 to-amber-400",
  },
  {
    id: 2,
    tag: "Motion-first tech",
    title: "Designed to sparkle on screen and in your hands.",
    description:
      "Discover statement wearables, polished sound, and expressive layouts that turn visits into momentum.",
    image: watch,
    accent: "from-sky-500 via-cyan-400 to-emerald-400",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 900,
    autoplay: true,
    autoplaySpeed: 4500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
  };

  return (
    <section className="section-shell pt-10 md:pt-16">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 px-6 py-10 text-white shadow-[0_40px_120px_rgba(2,6,23,0.6)] md:px-12 md:py-14">
        <div className="animated-ring left-10 top-10 h-24 w-24" />
        <div className="animated-ring bottom-16 right-16 h-40 w-40 [animation-delay:1.2s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.2),_transparent_30%)]" />

        <Slider {...settings}>
          {heroSlides.map((slide) => (
            <div key={slide.id}>
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="relative z-10 max-w-xl space-y-6">
                  <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                    {slide.tag}
                  </span>
                  <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                    {slide.title}
                  </h1>
                  <p className="max-w-lg text-sm leading-7 text-slate-300 md:text-base">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleOrderPopup}
                      className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${slide.accent} px-6 py-3 font-semibold text-slate-950 transition duration-300 hover:scale-105`}
                    >
                      Shop Collection
                      <HiArrowRight />
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-white/20"
                    >
                      <HiPlay />
                      Watch Lookbook
                    </button>
                  </div>
                  <div className="grid max-w-md grid-cols-3 gap-4 pt-4">
                    {[
                      ["24H", "Fast shipping"],
                      ["4.9", "Customer rating"],
                      ["120+", "Premium drops"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur"
                      >
                        <p className="text-2xl font-bold">{value}</p>
                        <p className="mt-1 text-xs text-slate-300">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative flex items-center justify-center">
                  <div className={`absolute h-72 w-72 rounded-full bg-gradient-to-br ${slide.accent} opacity-80 blur-3xl md:h-96 md:w-96`} />
                  <div className="glass-panel relative shine-card overflow-hidden rounded-[2rem] border-white/10 p-6">
                    <div className="absolute right-5 top-5 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700">
                      New season
                    </div>
                    <img
                      src={slide.image}
                      alt={slide.tag}
                      className="float-gentle relative z-10 mx-auto max-h-[420px] object-contain drop-shadow-[0_30px_40px_rgba(15,23,42,0.45)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
