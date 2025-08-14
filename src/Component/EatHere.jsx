import React, { useState } from "react";

const EatHere = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    tableNumber: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!formData.tableNumber) newErrors.tableNumber = "Table number is required";
    if (formData.guests < 1) newErrors.guests = "At least 1 guest required";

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
      console.log("Reservation Data:", formData);
      if (onSubmit) onSubmit(formData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          🍽 Dine-In Reservation
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Please provide your details to reserve your table.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border ${
                errors.name ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500`}
              placeholder="John Doe"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full border ${
                errors.phone ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500`}
              placeholder="9876543210"
            />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
          </div>

          {/* Table Number */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Table Number <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="tableNumber"
              value={formData.tableNumber}
              onChange={handleChange}
              className={`w-full border ${
                errors.tableNumber ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500`}
              placeholder="5"
            />
            {errors.tableNumber && (
              <p className="text-red-500 text-sm">{errors.tableNumber}</p>
            )}
          </div>

          {/* Guests */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Number of Guests <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
              className={`w-full border ${
                errors.guests ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500`}
            />
            {errors.guests && <p className="text-red-500 text-sm">{errors.guests}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Reserve Table
          </button>
        </form>
      </div>
    </div>
  );
};

export default EatHere;
