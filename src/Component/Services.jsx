import React, { useEffect, useRef, useState } from "react";
import useDataStore from "../Zustand/GetData";

const Services = () => {
  const { data, init } = useDataStore();
  const scrollRef = useRef(null);
  const [items, setItems] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  // Load data
  useEffect(() => {
    return init();
  }, [init]);

  // Check screen size
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Duplicate data for seamless loop
  useEffect(() => {
    if (data && data.length > 0) {
      setItems([...data, ...data]);
    }
  }, [data]);

  // Auto-scroll only for non-mobile screens
  useEffect(() => {
    if (isMobile) return; // Disable auto-scroll on small devices

    const container = scrollRef.current;
    if (!container || items.length === 0) return;

    let scrollSpeed = 0.5;
    let animationFrameId;

    const scrollStep = () => {
      container.scrollLeft += scrollSpeed;
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    };

    animationFrameId = requestAnimationFrame(scrollStep);

    return () => cancelAnimationFrame(animationFrameId);
  }, [items, isMobile]);

  return (
    <section className="w-full flex flex-col items-center bg-black/60 py-4 px-2 justify-center ">
      <div className=" flex items-center justify-around overflow-auto w-full py-4">
        <div className="flex-col items-start gap-3">
          <i className="text-[#01693A] text-sm sm:text-4xl">Services</i>
          <img src="/images/pizza.png" alt="Pizza" className="h-16 sm:h-28 w-32" />
        </div>

        <div
          ref={scrollRef}
          className={`flex gap-6 px-4 select-none ${
            isMobile ? "overflow-x-auto scrollbar-hide" : "overflow-hidden"
          }`}
          style={{
            scrollBehavior: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {items.map((category, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[90px] sm:min-w-[120px] hover:scale-101 transition-transform duration-300"
            >
              <img
                src={category.items?.[0]?.image || "/default.png"}
                alt={category.items?.[0]?.name || "Category Image"}
                className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-full border-2 border-white shadow-lg hover:shadow-2xl "
              />
              <p className="text-white text-center mt-2 text-xs sm:text-lg font-medium truncate w-full px-2">
                {category.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
