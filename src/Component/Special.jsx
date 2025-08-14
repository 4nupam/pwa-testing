import React from "react";

const Special = () => {
  return (
    <section className='relative w-full bg-[url("/Special.png")] bg-cover bg-center bg-no-repeat'>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="flex-1 text-white space-y-4">
          <i className="text-[#2EF2FF] text-lg tracking-wide">Special Offers</i>
          <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
            Burgers With Onion Dip <br /> & Potato Chips
          </h2>
          <p className="text-gray-200 text-sm sm:text-base max-w-lg leading-relaxed">
            Per Serving: 510 calories; fat 26g; saturated fat 10g; cholesterol
            88mg; sodium 883mg; protein 31g; carbohydrates 36g; sugars 9g; fiber
            1g; iron 4mg; calcium 97mg.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <button className="bg-[#2EF2FF] text-black font-semibold px-6 py-3 rounded-full hover:bg-[#22d1e4] transition-all duration-300">
              COMMING SOON
            </button>
            <span className="text-2xl font-bold text-[#FFD700]">$12.99</span>
          </div>
        </div>

        {/* Right Product Image */}
        <div className="flex-1 flex justify-between items-center relative">
          {/* Decorative Background */}
          <div
            className="shadow-lg relative z-10"
            style={{
              backgroundImage: 'url("/Background.png")',
              width: "600px",
              height: "300px",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Sale Badge */}
            <img
              src="/images/sale.png"
              alt="Sale Badge"
              className="absolute -top-6 -right-6 w-32 drop-shadow-lg animate-bounce"
            />
            {/* Burger */}
            <img
              src="/images/burger.png"
              alt="Burger"
              className="absolute inset-0 m-auto w-80 md:w-96 h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Special;
