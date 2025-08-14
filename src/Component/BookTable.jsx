import React, { useState } from "react";

const BookTable = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^\+91[6-9]\d{9}$/.test(formData.phone.replace(/\s+/g, ""))
    ) {
      newErrors.phone = "Phone number must be a valid Indian number starting with +91";
    }

    if (!formData.date) {
      newErrors.date = "Reservation date is required";
    } else {
      const today = new Date();
      const selectedDate = new Date(formData.date);
      // Reset time to 0 for proper comparison
      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.date = "Date cannot be in the past";
      }
    }

    if (!formData.time) {
      newErrors.time = "Reservation time is required";
    }

    if (!formData.guests || formData.guests < 1 || formData.guests > 20) {
      newErrors.guests = "Guests must be between 1 and 20";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For guests number, ensure it's a number
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number(value) : value,
    }));

    // Clear error on change
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      // handle submission logic here (e.g., API call)
      setSubmitted(true);
    }
  };

  return (
    <section className="max-w-full mx-auto p-6 bg-[var(--secondary-color)] shadow-lg rounded-md grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Left Image */}
      <div className="hidden md:block">
        <img src="/images/chef2.png" alt="Dining representation" className="w-[60%]" />
      </div>

      {/* Right Form */}
      <div>
        <h2 className="text-3xl font-semibold text-gray-900">Get in Touch</h2>
        <i className="mb-6 text-lg text-green-800">
          Reserve your dining table and enjoy a pleasant dining exierience.
        </i>

        {submitted ? (
          <div className="bg-green-100 text-green-800 p-4 rounded-md text-center">
            Thank you for your reservation! We will get back to you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 mt-4" noValidate>
            {/* Full Name */}
            <div className="flex flex-col">
              <label htmlFor="fullName" className="mb-1 font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.fullName ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.fullName && (
                <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="email" className="mb-1 font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@mail.com"
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col">
              <label htmlFor="phone" className="mb-1 font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 98765 43210"
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.phone ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Date */}
            <div className="flex flex-col">
              <label htmlFor="date" className="mb-1 font-medium text-gray-700">
                Reservation Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split("T")[0]}
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.date ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.date && (
                <p className="text-red-600 text-sm mt-1">{errors.date}</p>
              )}
            </div>

            {/* Time */}
            <div className="flex flex-col">
              <label htmlFor="time" className="mb-1 font-medium text-gray-700">
                Reservation Time
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.time ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.time && (
                <p className="text-red-600 text-sm mt-1">{errors.time}</p>
              )}
            </div>

            {/* Guests */}
            <div className="flex flex-col">
              <label htmlFor="guests" className="mb-1 font-medium text-gray-700">
                Number of Guests
              </label>
              <input
                type="number"
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                min="1"
                max="20"
                required
                className={`border-b px-3 py-2 focus:outline-none ${
                  errors.guests ? "border-red-500 focus:ring-red-500" : "border-gray-300 "
                }`}
              />
              {errors.guests && (
                <p className="text-red-600 text-sm mt-1">{errors.guests}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={Object.keys(errors).length > 0}
              className={`button w-full font-semibold rounded py-3 transition-colors duration-200
                ${
                  Object.keys(errors).length > 0
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                    : "bg-[#2EF2FF] text-[#080D27] hover:bg-[#1AC1D4]"
                }
              `}
            >
              Reserve Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default BookTable;
