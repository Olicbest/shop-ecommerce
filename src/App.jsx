import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Category from "./components/Category/Category";
import Category2 from "./components/Category/Category2";
import Services from "./components/Services/Services";
import Banner from "./components/Banner/Banner";
import Products from "./components/Products/Products";
import Blogs from "./components/Blogs/Blogs";
import Partners from "./components/Partners/Partners";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";

import headphone from "./assets/hero/headphone.png";
import smartwatch2 from "./assets/category/smartwatch2-removebg-preview.png";

const bannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Jan to 28 Jan",
  image: headphone,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4:
    "Sharper sound, warmer tones, and a bold silhouette built for your daily rhythm.",
  bgColor: "from-[#ff6b57] via-[#ff8359] to-[#ffb36b]",
};

const bannerData2 = {
  discount: "30% OFF",
  title: "Happy Hours",
  date: "14 Jan to 28 Jan",
  image: smartwatch2,
  title2: "Smart Solo",
  title3: "Weekend Drop",
  title4:
    "Track more, move faster, and keep your outfit sleek with a fresh tech-forward finish.",
  bgColor: "from-[#1eb980] via-[#27ca8f] to-[#5ee7b3]",
};

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup((prev) => !prev);
  };

  React.useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
      offset: 80,
    });
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-900 transition-colors duration-500 dark:bg-[#050816] dark:text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,145,77,0.16),_transparent_28%),radial-gradient(circle_at_80%_10%,_rgba(19,118,244,0.16),_transparent_30%),radial-gradient(circle_at_50%_90%,_rgba(45,204,111,0.14),_transparent_26%)]" />
      <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
        <span className="select-none bg-gradient-to-r from-cyan-300 via-white to-pink-300 bg-clip-text text-center text-xl font-bold uppercase tracking-[0.45em] text-transparent drop-shadow-[0_0_18px_rgba(255,255,255,0.35)] md:text-3xl">
          @Olicbest X handle
        </span>
      </div>
      <div className="relative z-10">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          handleOrderPopup={handleOrderPopup}
        />
        <div className="h-24 md:h-28" />
        <Hero handleOrderPopup={handleOrderPopup} />
        <Category />
        <Category2 />
        <Services />
        <Banner data={bannerData} handleOrderPopup={handleOrderPopup} />
        <Products handleOrderPopup={handleOrderPopup} />
        <Banner data={bannerData2} handleOrderPopup={handleOrderPopup} reverse />
        <Blogs />
        <Partners />
        <Footer />
        <Popup orderPopup={orderPopup} handleOrderPopup={handleOrderPopup} />
      </div>
    </div>
  );
};

export default App;
