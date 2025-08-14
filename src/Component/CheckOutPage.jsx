import React, { useState, useEffect } from "react";
import useDataStore from "../Zustand/GetData";
import { useNavigate } from "react-router-dom";

const CheckOutPage = () => {
  const { cart, clearCart } = useDataStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "cash",
    diningChoice: localStorage.getItem("diningChoice") || "eat_here",
  });

  const [errors, setErrors] = useState({});

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    // If cart is empty, redirect back
    if (cart.length === 0) {
      navigate("/cart");
    }
  }, [cart, navigate]);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (formData.diningChoice !== "eat_here" && !formData.address.trim()) {
      newErrors.address = "Delivery address is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("✅ Order placed:", { cart, totalAmount, ...formData });
      alert("Order placed successfully!");
      clearCart();
      localStorage.removeItem("diningChoice");
      navigate("/thank-you");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Checkout</h2>

        {/* Cart Summary */}
        <div className="mb-6 border-b pb-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-2"
            >
              <p>
                {item.name} x {item.quantity}
              </p>
              <p>₹{item.price * item.quantity}</p>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg mt-2">
            <span>Total</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border ${
                errors.name ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2`}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium text-gray-700">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full border ${
                errors.phone ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2`}
              placeholder="9876543210"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>

          {/* Address (Only if not Eat Here) */}
          {formData.diningChoice !== "eat_here" && (
            <div>
              <label className="block font-medium text-gray-700">
                Delivery Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={`w-full border ${
                  errors.address ? "border-red-500" : "border-gray-300"
                } rounded-lg p-2`}
                placeholder="123 Food Street, Taste City"
              />
              {errors.address && (
                <p className="text-red-500 text-sm">{errors.address}</p>
              )}
            </div>
          )}

          {/* Payment Method */}
          <div>
            <label className="block font-medium text-gray-700">
              Payment Method <span className="text-red-500">*</span>
            </label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
            >
              <option value="cash">Cash on Delivery</option>
              <option value="card">Credit/Debit Card</option>
              <option value="online">Online Payment</option>
              <option value="pay_counter">Pay at Counter</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckOutPage;
