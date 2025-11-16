import React, { useState } from "react";
import NotificationPopup from "./NotificationPopup";

const resolveApiBaseUrl = () => {
  // Check for explicit environment variable first
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  
  // Default to backend URL (Flask runs on port 5000)
  return "http://localhost:5000";
};

const API_BASE_URL = resolveApiBaseUrl();

const GetStartedPopup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "+91",
    details: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState({
    isOpen: false,
    type: "success",
    message: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showNotification = (type, message) => {
    setNotification({
      isOpen: true,
      type,
      message
    });
  };

  const closeNotification = () => {
    setNotification({
      isOpen: false,
      type: "success",
      message: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Validate phone number (should have more than just country code)
    const phoneTrimmed = formData.phone.trim();
    if (phoneTrimmed === "+91" || phoneTrimmed.length < 10) {
      showNotification("error", "Please enter a valid phone number");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone_number: phoneTrimmed,
        details: formData.details.trim()
      };

      // Validate payload before sending
      if (!payload.full_name || !payload.email || !payload.phone_number) {
        showNotification("error", "Please fill in all required fields");
        setIsSubmitting(false);
        return;
      }

      console.log("Submitting to:", `${API_BASE_URL}/api/agent`);
      console.log("Payload:", payload);

      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Request timeout. Please try again.")), 10000); // 10 second timeout
      });

      // Create the fetch promise
      const fetchPromise = fetch(`${API_BASE_URL}/api/agent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      // Race between fetch and timeout
      const response = await Promise.race([fetchPromise, timeoutPromise]);

      console.log("Response status:", response.status);

      // Parse response (can only read body once)
      let result;
      try {
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          result = await response.json();
        } else {
          const text = await response.text();
          result = text ? JSON.parse(text) : {};
        }
        console.log("Response data:", result);
      } catch (parseError) {
        console.error("Failed to parse response:", parseError);
        throw new Error("Invalid response from server");
      }

      // Check if response is ok after parsing
      if (!response.ok) {
        const errorMsg = result.error || `Server error: ${response.status} ${response.statusText}`;
        console.error("API Error:", errorMsg);
        throw new Error(errorMsg);
      }

      // Show success notification immediately
      showNotification("success", result.message || "Thank you! Your request has been submitted.");
      
      // Close popup and reset form after a shorter delay
      setTimeout(() => {
        onClose();
        setFormData({
          fullName: "",
          email: "",
          phone: "+91",
          details: ""
        });
      }, 1500);
    } catch (error) {
      console.error("Error submitting form:", error);
      if (error.name === "TypeError" && error.message.includes("fetch")) {
        showNotification("error", "Cannot connect to server. Please make sure the backend is running on http://localhost:5000");
      } else if (error.message.includes("timeout")) {
        showNotification("error", "Request took too long. Please check your connection and try again.");
      } else {
        showNotification("error", error.message || "An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-50 backdrop-blur-lg p-2 sm:p-4 overflow-y-auto">
      <div className="relative bg-[#FFFFFF1A] border border-[#FFFFFF1A] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 max-w-2xl w-full my-auto shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-gray-300 transition-colors p-1 sm:p-2 touch-manipulation"
          aria-label="Close"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Form Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center mb-4 sm:mb-6 font-inter">
          Get Started!
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-white mb-1.5 sm:mb-2 font-open-sans">
              Your Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your name..."
              className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
              required
            />
          </div>

          {/* Email and Phone in one row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Email */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5 sm:mb-2 font-open-sans">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your mail id..."
                className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-white mb-1.5 sm:mb-2 font-open-sans">
                Phone number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number..."
                className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors font-open-sans"
                required
              />
            </div>
          </div>

          {/* Details */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-white mb-1.5 sm:mb-2 font-open-sans">
              Details
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleInputChange}
              placeholder="Provide us with further details..."
              rows={3}
              className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base bg-white border border-[#B4B4B4D4] rounded-lg text-black placeholder-black focus:outline-none focus:border-[#B4B4B4D4] transition-colors resize-none font-dm-sans sm:rows-4"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg text-sm sm:text-base text-blue-500 bg-white hover:text-white hover:bg-blue-500 font-medium font-open-sans transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed touch-manipulation"
          >
            {isSubmitting ? "Sending..." : "Send a request"}
          </button>
        </form>
      </div>

      {/* Notification Popup */}
      <NotificationPopup
        isOpen={notification.isOpen}
        onClose={closeNotification}
        type={notification.type}
        message={notification.message}
        duration={notification.type === "success" ? 3000 : 4000}
      />
    </div>
  );
};

export default GetStartedPopup;
