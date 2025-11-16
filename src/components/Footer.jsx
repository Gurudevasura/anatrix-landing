import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import LogoDark from "../assets/images/logo-dark.png";
import LogoLight from "../assets/images/logo-light.png";

const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer className="relative text-white py-8 sm:py-12 md:py-16 overflow-hidden w-full">
      {/* Glass Blur Overlay */}
      <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(88,44,130,0.9)_0%,rgba(36,99,235,0.6)_40%,rgba(1,11,38,0)_80%)] blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-full px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
        {/* ===== Left Section - Logo & About ===== */}
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center space-x-2">
            {/* Replace with your logo */}
            <Link
              to="/"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <img
                src={theme === 'dark' ? LogoDark : LogoLight}
                alt="ANATRIX AI Logo"
                className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto"
              />
            </Link>

          </div>
          <p className="text-base sm:text-lg md:text-base text-white leading-relaxed max-w-xs font-open-sans">
            Next-generation AI & analytics solutions for digital transformation.
            Empowering businesses with intelligent automation and advanced data intelligence.
          </p>

          <p className="text-xs sm:text-sm md:text-sm text-white pt-4 font-open-sans">
            © 2025 Anatrix AI company. All Rights Reserved
          </p>
        </div>

        {/* ===== Column 1 ===== */}
        <div className="space-y-3 sm:space-y-4">
          <h4 className="text-base sm:text-lg md:text-xl lg:text-xl font-semibold text-white mb-4 sm:mb-5 md:mb-6 font-open-sans">Who We Are!</h4>
          <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg md:text-base text-white">

            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Services</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Products</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Contact Us</a></li>
          </ul>
        </div>

        {/* ===== Column 2 ===== */}
        <div className="space-y-3 sm:space-y-4">
          <h4 className="text-base sm:text-lg md:text-xl lg:text-xl font-semibold text-white mb-4 sm:mb-5 md:mb-6 font-open-sans">Social links</h4>
          <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg md:text-base text-white">
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">LinkedIn</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Twitter</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Facebook</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Instagram</a></li>
          </ul>
        </div>

        {/* ===== Column 3 ===== */}
        <div className="space-y-3 sm:space-y-4">
          <h4 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white mb-4 sm:mb-5 md:mb-6"></h4>
          <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg md:text-base text-white">
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Privacy Policy and Terms of Service</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Anatrix AI Privacy Policy</a></li>
            <li><a href="#" className="text-white hover:text-white/80 transition font-open-sans">Anatrix AI Terms of Service</a></li>
          </ul>
           {/* <p className="text-base sm:text-lg mt-10 md:text-base text-white font-open-sans">Sign up for more.</p> */}

          {/* Email input */}
          {/* <div className="flex items-center dark:bg-white/10 bg-gray-100/80 backdrop-blur-md border dark:border-white/20 border-gray-300/50 rounded-full px-5 sm:px-6 md:px-8 py-3 sm:py-4 w-full max-w-sm transition hover:shadow-lg">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-transparent outline-none text-white placeholder-white/70 text-sm sm:text-base md:text-lg font-open-sans"
              />
            <ArrowRight className="text-white" size={24} />
          </div> */}
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
