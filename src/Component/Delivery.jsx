import React from "react";

const Delivery = () => {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-10 bg-[var(--primary-color)] text-white">
      {/* Left Section */}
      <div className="flex flex-col gap-4 md:w-1/2">
        <h2 className="text-[#2EF2FF] text-lg sm:text-2xl font-bold flex items-center gap-2">
          <i className="text-[#01693A] text-2xl sm:text-4xl">We Guarantee</i>
          <span className="text-white">30 Minutes Delivery!</span>
        </h2>

        <p className="text-gray-200 text-sm sm:text-lg leading-relaxed">
          30-Minutes Delivery Guarantee! Botanica’s is the only food company
          that guarantees your order will arrive within 30 minutes — or we’ll
          give you a free Regular.
        </p>
      </div>

      {/* Center Image */}
      <div className="flex justify-center md:w-1/3">
        <img
          src="/images/delivery.png"
          alt="Fast Delivery"
          className="w-48 sm:w-64 md:w-72 object-contain drop-shadow-lg"
        />
      </div>

      {/* Right Section */}
      <div className="flex flex-col gap-4 md:w-1/2 text-right md:text-right">
        <h3 className="text-lg sm:text-xl font-semibold text-[#2EF2FF]">
          Choose what you want & select a pickup time
        </h3>

        <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non mi
          eu neque congue pellentesque ut non ligula. Duis dignissim feugiat
          quam.
        </p>

        <button className="mt-2 px-6 py-2 rounded-full bg-[#2EF2FF] text-black font-medium hover:brightness-110 transition-all">
          Explore Below
        </button>
      </div>
    </section>
  );
};

export default Delivery;
