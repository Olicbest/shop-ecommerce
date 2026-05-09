import React from "react";
import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";

import p1 from "../../assets/product/p-1.jpg";
import p2 from "../../assets/product/p-2.jpg";
import p3 from "../../assets/product/p-3.jpg";
import p4 from "../../assets/product/p-4.jpg";
import p5 from "../../assets/product/p-5.jpg";
import p7 from "../../assets/product/p-7.jpg";

const products = [
  {
    title: "Velocity Headset",
    image: p1,
    text: "Clean acoustic detail in a bold silhouette designed for everyday flex.",
    price: "$129",
    rating: "4.9",
    badge: "Hot",
  },
  {
    title: "Aura Speaker",
    image: p2,
    text: "Compact body, fuller bass, and premium energy for your workspace.",
    price: "$149",
    rating: "4.8",
    badge: "New",
  },
  {
    title: "Shift Console",
    image: p3,
    text: "A stronger display section for gamers who want products to look alive.",
    price: "$329",
    rating: "4.7",
    badge: "Top",
  },
  {
    title: "Pulse Camera",
    image: p4,
    text: "Sharper capture with a cleaner visual presentation and modern polish.",
    price: "$219",
    rating: "4.8",
    badge: "Sale",
  },
  {
    title: "Neon Earbuds",
    image: p5,
    text: "Pocket-friendly sound with a premium card layout and sleek hover motion.",
    price: "$89",
    rating: "4.6",
    badge: "Drop",
  },
  {
    title: "Orbit Watch",
    image: p7,
    text: "Fitness-ready and fashion-ready, now showcased in a stronger storefront grid.",
    price: "$179",
    rating: "4.9",
    badge: "Best",
  },
];

const Products = ({ handleOrderPopup }) => {
  return (
    <section id="products" className="section-shell scroll-mt-28">
      <div data-aos="fade-up">
        <Heading
          title="Best Selling Products"
          subtitle="These cards now have stronger hierarchy, hover motion, and a much more premium product presentation."
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard
            key={product.title}
            product={product}
            index={index}
            handleOrderPopup={handleOrderPopup}
          />
        ))}
      </div>
    </section>
  );
};

export default Products;
