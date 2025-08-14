import React from "react";

const Drinks = () => {
  return (
    <section className="relative mt-3 mb-3 bg-blue-50 text-white flex items-center justify-center py-16 overflow-hidden">
      {/* Decorative Floating Images */}
      <img
        src="/images/footer1.png"
        alt="Decor"
        className="absolute top-0 left-0 w-42 hidden md:block"
      />
      <img
        src="/images/footer2.png"
        alt="Decor"
        className="absolute bottom-0 right-0 w-42  hidden md:block"
        // style={{ animationDelay: "0.5s" }}
      />

      <div className="max-w-7xl mx-auto px-12 flex flex-wrap items-center justify-center gap-12">
        {/* Text Section */}
        <div className="flex-1 min-w-[280px]">
          <h1 className="text-4xl font-bold mb-4 leading-tight text-[#2EF2FF]">
            Refreshing Drinks for Every Mood
          </h1>
          <p className="text-[var(--secondary-color)] mb-6 leading-relaxed">
            Quench your thirst with our handpicked collection of refreshing
            drinks. From fizzy sodas to exotic fruit juices, every sip brings
            you the perfect blend of flavor and freshness. Special discounts
            available now!
          </p>
          <button className="px-8 py-3 bg-[#2EF2FF] text-[#080D27] font-semibold rounded-lg hover:bg-[#1AC1D4] transition-colors duration-200">
           Availble Soon
          </button>
        </div>

        {/* Image Section */}
        <div className="flex-1 min-w-[280px] flex justify-start">
          <img
            src="/images/drinks.png"
            alt="Refreshing Drinks"
            className="w-full max-w-sm h-96"
          />
        </div>
      </div>
    </section>
  );
};

export default Drinks;
