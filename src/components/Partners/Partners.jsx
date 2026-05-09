import React from "react";

import br1 from "../../assets/brand/br-1.png";
import br2 from "../../assets/brand/br-2.png";
import br3 from "../../assets/brand/br-3.png";
import br4 from "../../assets/brand/br-4.png";
import br5 from "../../assets/brand/br-5.png";

const brands = [br1, br2, br3, br4, br5];

const Partners = () => {
  const loopedBrands = [...brands, ...brands];

  return (
    <section className="container py-12">
      <div className="glass-panel overflow-hidden rounded-[2rem] px-6 py-8">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-slate-400">
            Trusted Partners
          </p>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-12">
            {loopedBrands.map((brand, index) => (
              <div
                key={`${brand}-${index}`}
                className="flex h-20 w-36 items-center justify-center rounded-2xl bg-white/70 px-6 dark:bg-white/5"
              >
                <img src={brand} alt="brand logo" className="max-h-10 object-contain opacity-80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
