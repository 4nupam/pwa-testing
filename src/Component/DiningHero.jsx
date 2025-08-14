import React from "react";

const DiningHero = () => {
  const heroBg =
    "https://images.pexels.com/photos/17023047/pexels-photo-17023047.jpeg";

  return (
    <section
      className="relative w-full min-h-[80vh] flex flex-col md:flex-row items-center justify-around px-6 md:px-16 py-16 text-left text-white"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* Chef Image */}
      <img
        src="/images/chef.png"
        alt="Chef"
        className="relative z-10 w-full max-w-md mb-12 md:mb-0 md:mr-12 rounded-lg object-cover shadow-2xl"
        style={{ filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.5))" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-xl space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Book Your Table at{" "}
          <span className="bg-[var(--secondary-color) text-white] p-2 rounded-md">
            FOODI
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          Enjoy an unforgettable dining experience with fresh ingredients, royal
          flavors, and impeccable service. Reserve your spot now to delight in
          culinary excellence.
        </p>
        <button
          onClick={() => {
            alert("Redirecting to booking page...");
          }}
          className="px-8 py-3 bg-[#2EF2FF] text-[#080D27] font-semibold rounded-lg hover:bg-[#1AC1D4] transition-colors duration-300"
        >
          Book a Table Below
        </button>
      </div>
    </section>
  );
};

export default DiningHero;
