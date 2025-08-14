import React from "react";
import { FaUtensils, FaTruck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const PopUp = ({ onChoice }) => {
    const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-70 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md text-center animate-bounceIn">
        <h2 className="text-xl font-bold mb-3 text-gray-800">🍽 Hey foodie!</h2>
        <p className="mb-6 text-gray-600">
          Quick question before we serve your delicious order — Are we plating
          it for you here or sending it on a little road trip to your home? 🚀
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/eat-here")}
            className="flex items-center gap-2 px-5 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition transform hover:scale-105"
          >
            <FaUtensils />
            Eat Here
          </button>
          <button
            onClick={() => navigate("/checkout")}
            className="flex items-center gap-2 px-5 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition transform hover:scale-105"
          >
            <FaTruck />
            Home Delivery
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopUp;
