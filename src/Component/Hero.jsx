import React, { useEffect } from "react";
import useDataStore from "../Zustand/GetData";

const Hero = () => {
  const { data, init } = useDataStore();

  useEffect(() => {
    return init();
  }, [init]);

  const categoryData = data?.[0] || null;
  console.log(data)

  const heroBg =
    "https://images.pexels.com/photos/27669087/pexels-photo-27669087.png";

  return (
    <section
      className="relative flex flex-col-reverse sm:flex-row items-center justify-between px-6 sm:px-12 py-10 sm:py-16 min-h-[400px] sm:min-h-[80vh] w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* LEFT TEXT */}
      <div className="relative z-10 sm:w-1/2 text-center sm:text-left text-white space-y-4 animate-fadeIn">
        <h1 className="text-[clamp(2rem,5vw,4.5rem)] font-extrabold drop-shadow-lg leading-tight">
          {categoryData?.category || "Loading Category..."}
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-200 max-w-lg mx-auto sm:mx-0">
          {categoryData?.items?.[0]?.name
            ? `Try our signature dish – ${categoryData.items[0].name}`
            : "Fetching delicious items..."}
        </p>
        <p
          className="text-[clamp(1.5rem,2.5vw,2rem)] 
             bg-black/60 
             px-1 py-3 sm:px-6 sm:py-4 
             rounded-xl sm:rounded-2xl 
             text-white font-medium 
             text-center sm:text-left 
             shadow-lg leading-snug max-w-xl"
        >
          “Hungry? Foodi Works Even When Wi-Fi Doesn’t.”
        </p>

        <button className="mt-4 px-6 py-3 bg-[var(--accent-color)] text-black font-semibold rounded-full shadow-lg hover:bg-[var(--secondary-color)] focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-color)] transition-all duration-300">
          Explore Menu Below
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative z-10 sm:w-1/2 flex justify-center mt-6 sm:mt-0 animate-slideUp">
        <div className="relative">
          <img
            src="/images/chicken.png"
            alt={categoryData?.items?.[0]?.name || "Royal Dish"}
            className="w-[200px] xs:w-[250px] sm:w-[300px] lg:w-[350px] object-contain"
          />
          <img
            src="/images/sale.png"
            alt="Special Offer"
            className="absolute w-[40px] xs:w-[50px] sm:w-[80px] lg:w-[100px] top-2 right-[90%] object-contain"
          />
          <img
            src="/images/lemon.png"
            alt="Fresh Lemon"
            className="absolute w-[40px] xs:w-[50px] sm:w-[80px] lg:w-[100px] bottom-1 right-[5%] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
