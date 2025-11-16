import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import Navigation from "./Navigation";
import Footer from "./Footer";
import smallcircle from "../assets/images/smallcircle.svg";
import midumcircle from "../assets/images/mediumcircle.svg";
// import bigcircle from "../assets/images/big circle.png"; // not used
import ourmission from "../assets/images/ourmission.png";
import ourvission from "../assets/images/our vission.png";
import BgImg from "../assets/images/bg-img.png";
import starImg from "../assets/images/star-img.png";
import sevenStar from "../assets/images/7star.png";
import readyStar from "../assets/images/ready-star.png";

const Who_are = () => {
  const { theme } = useTheme();
  return (
    <>
      <main className="dark:text-white text-gray-900 antialiased overflow-hidden transition-colors duration-300" style={{ background: theme === 'dark' ? 'linear-gradient(to left, #1cb5e0, #000046)' : 'linear-gradient(to left, #cffafe, #e0f2fe)' }}>
        <Navigation />

        {/* Who We Are Section */}
        <section className="relative z-10 flex flex-col items-center justify-center pt-12 sm:pt-16 md:pt-20 lg:pt-20 px-4 sm:px-6 lg:px-8">
          {/* Decorative circles */}
          <img
            src={smallcircle}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none absolute -z-10 top-8 sm:top-10 left-1/2 -translate-x-1/2 w-[140%] max-w-[1100px] opacity-80"
          />
          <img
            src={midumcircle}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-[160%] max-w-[1400px] opacity-70"
          />

          {/* Floating stars */}
          <div className="absolute inset-0 -z-10 pointer-events-none select-none">
            <img
              src={sevenStar}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 top-[12%] left-4 sm:left-8 md:left-16 opacity-60"
            />
            <img
              src={starImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 top-[45%] right-[8%] opacity-70"
            />
            <img
              src={readyStar}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 top-[58%] right-[5%] opacity-60"
            />
          </div>

          {/* Card */}
          <div className="w-full max-w-6xl mt-0 sm:mt-0 md:mt-0 mb-10 sm:mb-14 md:mb-16 rounded-3xl dark:bg-white/10 bg-gray-50/90 backdrop-blur-sm border dark:border-white/10 border-gray-300/30 shadow-2xl p-6 sm:p-10 lg:p-14" style={{ background: theme === 'dark' ? 'linear-gradient(45deg, #000428, #004e92)' : 'linear-gradient(45deg, #e0f2fe, #bae6fd)' }}>
            <h1 className="text-center font-bold tracking-tight font-inter text-3xl sm:text-5xl lg:text-6xl dark:text-white text-gray-900">
              <span className="block">Who We Are!</span>
            </h1>
            <div
              className="mt-6 sm:mt-8 space-y-4 sm:space-y-6 dark:text-gray-100 text-gray-800 max-w-4xl mx-auto font-normal text-justify text-lg leading-[130%] tracking-normal font-open-sans"
            >
              <p>
                Anatrix AI is a forward-thinking data analytics and artificial intelligence firm dedicated to unlocking the full potential of business intelligence through cutting-edge AI technologies.
              </p>
              <p>
                We specialize in delivering AI-powered solutions that drive transformation, efficiency, and innovation across industries.
              </p>
              <p>
                Founded with a mission to bridge the gap between raw data and actionable intelligence, Anatrix AI provides a comprehensive suite of services ranging from Business & Data analytics to Gen-AI solutions, process automation, and advanced machine learning models.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            {/* Left: Image */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full h-56 sm:h-72 lg:h-96 rounded-2xl  backdrop-blur-sm overflow-hidden">
                <img
                  src={ourmission}
                  alt="Our Mission"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Right: Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold font-inter dark:text-white text-gray-900">Our Mission</h2>
              <p className="mt-4 sm:mt-6 dark:text-gray-100 text-gray-800 leading-relaxed text-sm sm:text-base">
                To empower individuals and businesses through intelligent technologies, fostering a globally interconnected and sustainable society.
              </p>
              <p className="mt-3 dark:text-gray-100 text-gray-800 leading-relaxed text-sm sm:text-base" >
                We envision a future where innovation, inclusivity, and ethical technology create meaningful progress, connecting people, ideas, and industries to build a smarter and more sustainable world.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* soft background art */}
          <img
            src={BgImg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none absolute -z-10 bottom-[-30%] right-[-50%] w-[220%] sm:w-[180%] md:w-[140%] opacity-40"
          />

          <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            {/* Left: Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold font-inter dark:text-white text-gray-900">Our Vision</h2>
              <p className="mt-4 sm:mt-6 dark:text-gray-100 text-gray-800 leading-relaxed text-sm sm:text-base" >
                To provide cutting-edge data analytics and AI-powered solutions that simplify processes, unlock insights, and drive innovation across industries.
              </p>
              <p className="mt-3 dark:text-gray-100 text-gray-800 leading-relaxed text-sm sm:text-base">
                Our mission is to bridge the gap between data and decision-making by delivering seamless, adaptive, and value-driven AI solutions that enable organizations to operate with agility, precision, and competitive intelligence.
              </p>
            </div>

            {/* Right: Image */}
            <div>
              <div className="relative w-full h-56 sm:h-72 lg:h-96 rounded-2xl overflow-hidden">
                <img
                  src={ourvission}
                  alt="Our Vision"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 pb-16">
          <div className="mx-auto max-w-3xl text-center space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-inter dark:text-white text-gray-900">Ready to Transform with AI?</h2>
            <h3 className="text-sm sm:text-base dark:text-[#C9CCDB] text-gray-700 font-open-sans">
              Let's discuss how <span className="font-semibold">Anatrix AI</span> can accelerate your digital transformation
              <br className="hidden sm:block" /> and unlock new possibilities for your business.
            </h3>

            <form
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="sr-only" htmlFor="email">Email Address</label>
              <div className="flex items-center border dark:border-blue-300/50 border-blue-500/60 rounded-full px-4 py-2 w-full sm:w-[60%]">
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className="flex-1 bg-transparent outline-none dark:text-white text-gray-900 placeholder-gray-400 text-sm sm:text-base"
                />
                <ArrowRight aria-hidden size={20} className="dark:text-white text-gray-900" />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto dark:text-white text-gray-900 font-medium px-6 sm:px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 border dark:border-white/20 border-gray-300/50 dark:hover:border-white/40 hover:border-gray-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(97.53deg, rgba(74, 147, 255, 0.2) 0%, rgba(47, 21, 98, 0.2) 82.21%)",
                }}
              >
                Submit a Form <ArrowRight size={18} aria-hidden />
              </button>
            </form>
          </div>
        </section>
        <Footer />
      </main>


    </>
  );
};

export default Who_are;
