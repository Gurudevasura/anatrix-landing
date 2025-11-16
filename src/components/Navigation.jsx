import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import LogoDark from "../assets/images/logo-dark.png";
import LogoLight from "../assets/images/logo-light.png";
import GetStartedPopup from "./GetStartedPopup";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../contexts/ThemeContext";


const Navigation = () => {
  const { theme } = useTheme();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const Logo = theme === 'dark' ? LogoDark : LogoLight;

  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const productsBtnRef = useRef(null);

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((v) => !v);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isDropdownOpen) {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(e.target) &&
          productsBtnRef.current &&
          !productsBtnRef.current.contains(e.target)
        ) {
          setIsDropdownOpen(false);
        }
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [isDropdownOpen]);

  // Close mobile menu when clicking outside & ESC
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobileMenuOpen) {
        if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
          setIsMobileMenuOpen(false);
        }
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
      document.addEventListener("keydown", onEsc);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [isMobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prev || "";
    }
    return () => {
      document.body.style.overflow = prev || "";
    };
  }, [isMobileMenuOpen]);

  const solutions = [
    { title: "Saletrix", description: "Sales Forecasting and Analytics", route: "/saletrix" },
    { title: "Marketrix", description: "Market Intelligence and Analytics", route: "/marketrix" },
    { title: "Logistrix", description: "Logistics and Supply Chain Analytics", route: "/logistrix" },
    { title: "Sctrix", description: "Travel, Quality, KPI and Finance Analytics", route: "/sctrix" },
    { title: "Optrix", description: "Cost Modeling and Optimization Analytics", route: "/optrix" },
    { title: "Humatrix", description: "Spend Analytics and Contract Compliance", route: "/humatrix" },
  ];

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-5 md:px-6 lg:px-8 xl:px-12 py-3 sm:py-4 backdrop-blur-lg border-b dark:border-white/10 border-gray-300/30 transition-colors duration-300 dark:bg-gradient-to-r dark:from-[#000046] dark:to-[#1cb5e0] bg-gradient-to-r from-blue-50 to-cyan-100">
        {/* Logo */}
            <Link to="/" className="flex-shrink-0 min-w-[120px] dark:text-white text-gray-800">
          <img
            src={Logo}
            alt="ANATRIX AI Logo"
            className="w-[140px] h-[28px] sm:w-[168px] sm:h-[33px] md:w-[196px] md:h-[39px] lg:w-[224px] lg:h-[44px] object-contain"
            loading="eager"
            decoding="async"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-7 xl:gap-9 text-xs sm:text-sm md:text-[14px] lg:text-[14px] xl:text-[14px] font-open-sans font-semibold dark:text-white text-gray-700">
            <li>
              <NavLink
                to="/who_are"
                className={({ isActive }) =>
                  `inline-flex items-center py-2 px-1 transition-colors font-semibold ${
                    isActive
                      ? "dark:text-cyan-300 text-blue-600"
                      : "dark:hover:text-cyan-300 hover:text-blue-600"
                  }`
                }
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Who We Are!
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/#what-we-do"
                className={() =>
                  `inline-flex items-center py-2 px-1 transition-colors font-semibold dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
                }
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname === "/") {
                    const whatWeDoSection = document.getElementById("what-we-do");
                    if (whatWeDoSection) {
                      whatWeDoSection.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  } else {
                    navigate("/#what-we-do", { replace: false });
                    // Scroll to section after navigation - don't scroll to top
                    setTimeout(() => {
                      const whatWeDoSection = document.getElementById("what-we-do");
                      if (whatWeDoSection) {
                        whatWeDoSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }, 150);
                  }
                }}
              >
                Services
              </NavLink>
            </li>

            {/* Products Dropdown */}
            <li className="relative">
              <button
                ref={productsBtnRef}
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                onClick={() => setIsDropdownOpen((v) => !v)}
                onMouseEnter={() => setIsDropdownOpen(true)}
                className={`inline-flex items-center gap-1 py-2 px-1 transition-colors font-semibold ${
                  location.pathname.startsWith('/saletrix') || 
                  location.pathname.startsWith('/marketrix') || 
                  location.pathname.startsWith('/logistrix') || 
                  location.pathname.startsWith('/sctrix') || 
                  location.pathname.startsWith('/optrix') || 
                  location.pathname.startsWith('/humatrix')
                    ? "dark:text-cyan-300 text-blue-600"
                    : "dark:hover:text-cyan-300 hover:text-blue-600"
                }`}
              >
                <span>Products</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                ref={dropdownRef}
                onMouseLeave={() => setIsDropdownOpen(false)}
                className={`absolute top-full left-0 mt-2 w-[20rem] max-w-[90vw] backdrop-blur-xl border border-white/15 bg-white dark:bg-[#000046] rounded-xl shadow-2xl z-[60] overflow-hidden transition-all duration-200
                  ${isDropdownOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}
                `}
                role="menu"
               
              >
                <div className="p-2">
                  <div className="space-y-1">
                    {solutions.map((solution) => (
                      <NavLink
                        key={solution.route}
                        to={solution.route}
                        className={({ isActive }) =>
                          `flex items-start gap-3 px-4 py-3 rounded-lg transition-all text-sm group ${
                            isActive
                              ? "dark:text-cyan-300 text-blue-600 dark:bg-white/10 bg-gray-200/50"
                              : "dark:text-white text-gray-800 dark:hover:text-cyan-300 hover:text-blue-600 dark:hover:bg-white/10 hover:bg-gray-200/50"
                          }`
                        }
                        onClick={() => {
                          setIsDropdownOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        role="menuitem"
                      >
                        <span className={`mt-1 w-2 h-2 rounded-full transition-opacity ${
                          location.pathname === solution.route
                            ? "bg-cyan-400 opacity-100"
                            : "bg-cyan-400 opacity-0 group-hover:opacity-100"
                        }`} />
                        <span className="flex-1">
                          <span className="block font-semibold">{solution.title}</span>
                          <span className="block text-xs dark:text-gray-300 text-gray-600 mt-0.5">{solution.description}</span>
                        </span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            <li>
              <NavLink
                to="/#support"
                className={() =>
                  `inline-flex items-center py-2 px-1 transition-colors font-semibold dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
                }
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname === "/") {
                    const supportSection = document.getElementById("support");
                    if (supportSection) {
                      supportSection.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  } else {
                    navigate("/#support", { replace: false });
                    // Scroll to section after navigation - don't scroll to top
                    setTimeout(() => {
                      const supportSection = document.getElementById("support");
                      if (supportSection) {
                        supportSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }, 150);
                  }
                }}
              >
                Support
              </NavLink>
            </li>
            <li>
              <NavLink to="/blogs" className={() =>
                `inline-flex items-center py-2 px-1 transition-colors font-semibold dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
              }
              onClick={() => {
                navigate("/blogs", { replace: false });
              }}
              >
                Blogs
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Desktop Get Started & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={openPopup}
            className="relative overflow-hidden px-4 xl:px-6 py-2 xl:py-2.5 rounded-lg xl:rounded-xl border dark:border-blue-400/40 border-blue-500/60 backdrop-blur-md dark:text-white text-gray-800 font-open-sans text-sm xl:text-base dark:shadow-[0_0_25px_rgba(255,255,255,0.1)] shadow-[0_0_25px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] active:scale-95"
          style={{ background: theme === 'dark' ? 'linear-gradient(45deg, #000428, #004e92)' : 'linear-gradient(45deg, #e0f2fe, #bae6fd)' }}
          >
            <span className="relative z-10">Get Started</span>
          </button>
          <ThemeToggle />
        </div>

        {/* Mobile Theme Toggle & Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={toggleMobileMenu}
            className="p-2 -mr-1 dark:text-white text-gray-800 dark:hover:text-cyan-300 hover:text-blue-600 transition-colors z-[70]"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile/Tablet Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        aria-hidden={!isMobileMenuOpen}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          onClick={closeMobileMenu}
        />

        {/* Panel */}
        <div
          ref={mobileMenuRef}
          className={`absolute top-0 right-0 h-[100svh] w-full xs:w-[22rem] sm:w-[24rem] border-l dark:border-white/10 border-gray-300/30 shadow-2xl flex flex-col safe-area-pb transition-all duration-300 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            } dark:bg-gradient-to-l dark:from-[#1cb5e0] dark:to-[#000046] bg-gradient-to-l from-cyan-100 to-blue-50`}
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          {/* Mobile Header */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b dark:border-white/10 border-gray-300/30">
            <Link to="/" onClick={closeMobileMenu} className="min-w-[120px] dark:text-white text-gray-800">
              <img src={theme === 'dark' ? LogoDark : LogoLight} alt="ANATRIX AI Logo" className="w-[140px] h-[28px] sm:w-[168px] sm:h-[33px] md:w-[196px] md:h-[39px] lg:w-[224px] lg:h-[44px] object-contain" />
            </Link>
            <button
              onClick={closeMobileMenu}
              className="p-2 dark:text-white text-gray-800 dark:hover:text-cyan-300 hover:text-blue-600"
              aria-label="Close mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Mobile Nav (scrollable) */}
          <nav className="flex-1 overflow-y-auto px-4 sm:px-5 py-6">
            <ul className="space-y-2">
              <li>
                <NavLink
                  to="/who_are"
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 font-open-sans font-semibold text-xs sm:text-sm md:text-[14px] dark:hover:bg-white/10 hover:bg-gray-200/50 transition-colors ${
                      isActive
                        ? "dark:text-cyan-300 text-blue-600 dark:bg-white/5 bg-gray-200/30"
                        : "dark:text-white text-gray-800 dark:hover:text-cyan-300 hover:text-blue-600"
                    }`
                  }
                  onClick={() => {
                    closeMobileMenu();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Who We Are!
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/#what-we-do"
                  className={() =>
                    `block rounded-lg px-3 py-3 font-open-sans font-semibold text-xs sm:text-sm md:text-[14px] dark:hover:bg-white/10 hover:bg-gray-200/50 transition-colors dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    closeMobileMenu();
                    if (location.pathname === "/") {
                      const whatWeDoSection = document.getElementById("what-we-do");
                      if (whatWeDoSection) {
                        whatWeDoSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    } else {
                      navigate("/#what-we-do", { replace: false });
                      // Scroll to section after navigation - don't scroll to top
                      setTimeout(() => {
                        const whatWeDoSection = document.getElementById("what-we-do");
                        if (whatWeDoSection) {
                          whatWeDoSection.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }, 150);
                    }
                  }}
                >
                  Services
                </NavLink>
              </li>

              {/* Products accordion */}
              <li>
                <details className="group [&_summary::-webkit-details-marker]:hidden">
                  <summary className={`flex items-center justify-between rounded-lg px-3 py-3 font-open-sans font-semibold text-xs sm:text-sm md:text-[14px] select-none cursor-pointer dark:hover:bg-white/10 hover:bg-gray-200/50 ${
                    location.pathname.startsWith('/saletrix') || 
                    location.pathname.startsWith('/marketrix') || 
                    location.pathname.startsWith('/logistrix') || 
                    location.pathname.startsWith('/sctrix') || 
                    location.pathname.startsWith('/optrix') || 
                    location.pathname.startsWith('/humatrix')
                      ? "dark:text-cyan-300 text-blue-600"
                      : "dark:text-white text-gray-800"
                  }`}>
                    <span>Products</span>
                    <svg
                      className="w-5 h-5 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-2 ml-1 space-y-1">
                    {solutions.map((s) => (
                      <NavLink
                        key={s.route}
                        to={s.route}
                        className={({ isActive }) =>
                          `block rounded-md px-4 py-2 dark:hover:bg-white/10 hover:bg-gray-200/50 text-sm sm:text-base ${
                            isActive
                              ? "dark:text-cyan-300 text-blue-600 dark:bg-white/5 bg-gray-200/30"
                              : "dark:text-gray-200 text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600"
                          }`
                        }
                        onClick={() => {
                          closeMobileMenu();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        <div className="font-medium">{s.title}</div>
                        <div className={`text-xs sm:text-sm mt-0.5 ${
                          location.pathname === s.route
                            ? "dark:text-gray-200 text-gray-600"
                            : "dark:text-gray-300/90 text-gray-600"
                        }`}>{s.description}</div>
                      </NavLink>
                    ))}
                  </div>
                </details>
              </li>

              <li>
                <NavLink
                  to="/blogs"
                  className={() =>
                    `block rounded-lg px-3 py-3 font-open-sans font-semibold text-xs sm:text-sm md:text-[14px] dark:hover:bg-white/10 hover:bg-gray-200/50 transition-colors dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
                  }
                  onClick={() => {
                    closeMobileMenu();
                    navigate("/blogs", { replace: false });
                  }}
                >
                  Blogs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/#support"
                  className={() =>
                    `block rounded-lg px-3 py-3 font-open-sans font-semibold text-xs sm:text-sm md:text-[14px] dark:hover:bg-white/10 hover:bg-gray-200/50 transition-colors dark:text-white text-gray-700 dark:hover:text-cyan-300 hover:text-blue-600`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    closeMobileMenu();
                    if (location.pathname === "/") {
                      const supportSection = document.getElementById("support");
                      if (supportSection) {
                        supportSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    } else {
                      navigate("/#support", { replace: false });
                      // Scroll to section after navigation - don't scroll to top
                      setTimeout(() => {
                        const supportSection = document.getElementById("support");
                        if (supportSection) {
                          supportSection.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }, 150);
                    }
                  }}
                >
                  Support
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Mobile CTA */}
          <div className="px-4 sm:px-5 py-5 border-t dark:border-white/10 border-gray-300/30">
            <button
              onClick={() => {
                openPopup();
                closeMobileMenu();
              }}
              className="w-full relative overflow-hidden px-6 py-3 rounded-xl border dark:border-blue-400/40 border-blue-500/60 backdrop-blur-md dark:text-white text-gray-800 font-open-sans text-lg dark:shadow-[0_0_25px_rgba(255,255,255,0.1)] shadow-[0_0_25px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] active:scale-95"
              style={{
                background:
                  "linear-gradient(97.53deg, rgba(74, 147, 255, 0.2) 0%, rgba(47, 21, 98, 0.2) 82%)",
              }}
            >
              <span className="relative z-10">Get Started</span>
            </button>
          </div>
        </div>
      </div>

      {/* Popup */}
      <GetStartedPopup isOpen={isPopupOpen} onClose={closePopup} />

      {/* Offset for fixed header */}
      <div className="h-[60px] sm:h-[68px] md:h-[72px] lg:h-[76px]" />
    </>
  );
};

export default Navigation;
