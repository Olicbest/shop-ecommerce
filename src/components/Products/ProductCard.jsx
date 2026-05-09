import React from "react";
import { HiOutlineShoppingBag, HiStar } from "react-icons/hi";

const ProductCard = ({ product, index, handleOrderPopup }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 80}
      className="glass-panel hover-lift group relative overflow-hidden rounded-[1.8rem] p-5"
    >
      <div className="absolute right-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
        {product.badge}
      </div>
      <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-100 to-slate-200 p-5 dark:from-slate-800 dark:to-slate-900">
        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-52 object-contain transition duration-500 group-hover:scale-110 group-hover:rotate-3"
        />
      </div>
      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold dark:text-white">{product.title}</h3>
          <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <HiStar />
            {product.rating}
          </div>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
          {product.text}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
              Starting at
            </p>
            <p className="text-2xl font-bold dark:text-white">{product.price}</p>
          </div>
          <button
            type="button"
            onClick={handleOrderPopup}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:bg-orange-500 dark:bg-white dark:text-slate-950"
          >
            <HiOutlineShoppingBag />
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
