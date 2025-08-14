import React from "react";

const Star = ({ filled }) => (
  <svg
    className={`w-6 h-6 transition-colors duration-300 ${
      filled ? "text-yellow-400" : "text-gray-300"
    }`}
    fill="currentColor"
    viewBox="0 0 20 20"
    aria-hidden="true"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.974c.3.922-.755 1.688-1.538 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.783.57-1.838-.196-1.538-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.037 9.4c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.974z" />
  </svg>
);

const Testimonial = () => {
  const rating = 5; // change this to dynamic rating if needed

  return (
    <section
      className="max-w-6xl mx-auto px-6 py-12 relative rounded-lg overflow-hidden shadow-lg"
      style={{
        backgroundImage: "url('/images/Background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label="Customer testimonial section"
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/10 bg-opacity-40 rounded-lg pointer-events-none"></div>

      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="flex-shrink-0 relative w-40 h-40 md:w-96 md:h-96 rounded-lg overflow-hidden">
          <img
            src="/images/Testimonial.png"
            alt="Smiling customer"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="max-w-xl text-center md:text-left text-white">
          <p className="text-green-400 italic text-sm md:text-lg font-bold mb-2 tracking-wide">
            Testimonial
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
            What Customers Say About Us
          </h2>

          {/* Star Ratings */}
          <div
            className="flex justify-center md:justify-start space-x-1 mb-6"
            role="img"
            aria-label={`${rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} filled={star <= rating} />
            ))}
          </div>

          <blockquote className="text-lg md:text-xl font-light leading-relaxed mb-6">
            “Customer service is really fast, and this developer makes great
            quality themes! I would recommend this theme for all Shopify
            platforms.”
          </blockquote>
          <footer className="text-white font-semibold tracking-wide">
            — Customer, From Envato
          </footer>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
