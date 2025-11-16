import React, { useState } from "react";

const ScheduleCallPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    scheduleDate: "",
    phone: "+91",
    selectTime: "",
    details: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Schedule Call form submitted:", formData);
    // You can add API call here
    alert("Thank you! Your call has been scheduled.");
    onClose();
    // Reset form
    setFormData({
      fullName: "",
      email: "",
      scheduleDate: "",
      phone: "+91",
      selectTime: "",
      details: ""
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-50 backdrop-blur-lg">
      <div className="relative bg-[#FFFFFF1A] border border-[#FFFFFF1A] rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Form Title */}
        <h2 className="text-2xl font-bold text-white text-center mb-6 font-inter">
          Schedule a Call!
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
              Your Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your name..."
              className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
              required
            />
          </div>

          {/* Email and Schedule Date in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your mail id..."
                className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
                required
              />
            </div>

            {/* Schedule Date */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
                Schedule Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="scheduleDate"
                  value={formData.scheduleDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-inter"
                  required
                />
                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Phone and Select Time in one row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
                Phone number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number..."
                className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
                required
              />
            </div>

            {/* Select Time */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
                Select Time
              </label>
              <div className="relative">
                <select
                  name="selectTime"
                  value={formData.selectTime}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-inter appearance-none"
                  required
                >
                  <option value="">Select Time</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                </select>
                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 font-open-sans">
              Details
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleInputChange}
              placeholder="Provide us with further details..."
              rows={4}
              className="w-full px-4 py-3 bg-[#B4B4B4D4] border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors resize-none font-inter"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-6 rounded-lg text-white font-medium font-open-sans transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] active:scale-95"
            style={{
              background: 'linear-gradient(97.53deg, rgba(74, 147, 255, 0.8) 0%, rgba(47, 21, 98, 0.8) 82%)'
            }}
          >
            Send a request
          </button>
        </form>
      </div>
    </div>
  );
};

export default ScheduleCallPopup;
