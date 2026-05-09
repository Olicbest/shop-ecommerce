import React from "react";
import Heading from "../Shared/Heading";

import blog1 from "../../assets/blogs/blog-1.jpg";
import blog2 from "../../assets/blogs/blog-2.jpg";
import blog3 from "../../assets/blogs/blog-3.jpg";

const blogs = [
  {
    title: "How animated storefronts hold attention longer",
    image: blog1,
    text: "Motion helps users understand hierarchy faster and makes premium products feel premium.",
  },
  {
    title: "Building a cleaner tech-shopping mood",
    image: blog2,
    text: "Bold surfaces, subtle blur, and color accents create a modern store identity.",
  },
  {
    title: "Why hover states matter in ecommerce",
    image: blog3,
    text: "Interactive cards turn passive browsing into tactile exploration and better engagement.",
  },
];

const Blogs = () => {
  return (
    <section id="stories" className="section-shell scroll-mt-28">
      <div data-aos="fade-up">
        <Heading
          title="Fresh Stories"
          subtitle="A more editorial layout keeps the page from feeling like a basic starter template."
        />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {blogs.map((blog, index) => (
          <article
            key={blog.title}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="glass-panel hover-lift group overflow-hidden rounded-[1.8rem]"
          >
            <div className="overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Journal
              </p>
              <h3 className="mt-3 text-xl font-bold dark:text-white">{blog.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
                {blog.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
