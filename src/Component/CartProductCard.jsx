import React from "react";
import { FaStar } from "react-icons/fa";
import { FaPepperHot } from "react-icons/fa6";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

const CartProductCard = ({ product }) => {
  const {
    id,
    name,
    description,
    image,
    price,
    rating,
    tags,
    veg,
    spicy_level,
    available,
    quantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = product;

  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col sm:flex-row gap-4 border border-gray-200">
      {/* Product Image */}
      <div className="w-full sm:w-28 h-28 flex-shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-between flex-1">
        <div className="flex items-start justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{name}</h2>
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {available ? "Available" : "Out of Stock"}
          </span>
        </div>

        {/* Veg / Non-Veg & Spicy */}
        <div className="flex items-center gap-2 mt-1">
          <span
            className={`w-3 h-3 rounded-full border ${
              veg ? "bg-green-600 border-green-600" : "bg-red-600 border-red-600"
            }`}
          ></span>
          <div className="flex items-center gap-1">
            {Array.from({ length: spicy_level }).map((_, i) => (
              <FaPepperHot key={i} className="text-red-500 text-sm" />
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {tags?.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price, Rating, Quantity Controls */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-gray-900">
            ₹{price * quantity}
          </span>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="text-sm text-gray-700">{rating}</span>
          </div>
        </div>

        {/* Quantity & Remove */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQuantity(id)}
              className="p-1 border rounded hover:bg-gray-100"
            >
              <FiMinus />
            </button>
            <span className="font-semibold">{quantity}</span>
            <button
              onClick={() => increaseQuantity(id)}
              className="p-1 border rounded hover:bg-gray-100"
            >
              <FiPlus />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(id)}
            className="text-red-500 hover:text-red-700 flex items-center gap-1"
          >
            <FiTrash2 /> Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartProductCard;
