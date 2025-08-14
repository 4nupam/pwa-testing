import React from "react";
import Hero from "../../Component/Hero";
import Services from "../../Component/Services";
import Delivery from "../../Component/Delivery";
import Menu from "../../Component/Menu";
import Special from "../../Component/Special";
import Footer from "../../Component/Footer";
import Drinks from "../../Component/Drinks";

const HomeLayout = () => {
  return (
    <div className=" overflow-x-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <div className="">
        <Services />
      </div>

      {/* Delivery Section */}
      <div className="">
        <Delivery />
      </div>

      {/* Menu Section */}
      <div className="">
        <Menu />
      </div>

      {/* Special Section */}
      <div className="">
        <Special />
      </div>

      {/* Decorative Section Image */}
      <div className="">
        <img
          src="/images/Section.png"
          alt="Section Background"
          className="w-full h-auto object-cover cursor-pointer hover:scale-[1.01] transition-transform duration-300"
        />
      </div>

      {/* Drinks Section */}
      <div className="">
        <Drinks />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomeLayout;
