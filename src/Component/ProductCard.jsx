import React from "react";
import { FaStar, FaPepperHot } from "react-icons/fa";
import { FiMinus, FiPlus } from "react-icons/fi";
import useDataStore from "../Zustand/GetData";

const ProductCard = ({ product }) => {
  const {
    name,
    description,
    image,
    price,
    rating,
    tags,
    veg,
    spicy_level,
    available,
    id,
  } = product;

  const { cart, addToCart, increaseQuantity, decreaseQuantity } = useDataStore();

  // Check if item exists in cart
  const cartItem = cart.find((item) => item.id === id);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden  hover:scale-105 transition-transform duration-300 border border-white/20">
      {/* Image */}
      <div className="relative">
        <img
          src={image || "/default.png"}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {/* Veg/Non-Veg Dot */}
        <span
          className={`absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-white ${
            veg ? "bg-green-500" : "bg-red-500"
          }`}
        ></span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name + Rating */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          <span className="flex items-center gap-1 text-yellow-400 text-sm">
            <FaStar /> {rating}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mt-1 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {tags?.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Spicy Level */}
        <div className="flex items-center mt-3 text-red-500">
          {Array(spicy_level)
            .fill()
            .map((_, i) => (
              <FaPepperHot key={i} />
            ))}
        </div>

        {/* Price + Button / Quantity */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-[#2EF2FF]">
            ₹{price.toLocaleString()}
          </span>

          {cartItem ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQuantity(id)}
                className="p-1 rounded-full bg-[#2EF2FF] text-black hover:brightness-110"
              >
                <FiMinus />
              </button>
              <span className="text-white font-medium">{cartItem.quantity}</span>
              <button
                onClick={() => increaseQuantity(id)}
                className="p-1 rounded-full bg-[#2EF2FF] text-black hover:brightness-110"
              >
                <FiPlus />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${
                available
                  ? "bg-[#2EF2FF] text-black hover:brightness-110"
                  : "bg-gray-500 text-white cursor-not-allowed"
              }`}
              disabled={!available}
            >
              {available ? "Add to Cart" : "Out of Stock"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
