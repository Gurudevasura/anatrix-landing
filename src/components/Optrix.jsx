import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import Navigation from "./Navigation";
import Footer from "./Footer";
import smallcircle from "../assets/images/smallcircle.png";
import midumcircle from "../assets/images/midumcircle.png";
import starImg from "../assets/images/star-img.png";
import sevenStar from "../assets/images/7star.png";
import readyStar from "../assets/images/ready-star.png";
import BgImg from "../assets/images/bg-img.png";
import GroupPicture from "../assets/images/Grouppicture.png";

// Import product icons for Promo Screens
import MarketrixIcon from "../assets/images/productsicons/Marketrix.png";
import LogistrixIcon from "../assets/images/productsicons/Logistrix.png";
import SctrixIcon from "../assets/images/productsicons/Sctrix.png";

// Import SVG images for Take a Look section
import MarketrixSVG from "../assets/images/take a look/marketing.svg";
import LogistrixSVG from "../assets/images/take a look/logistics img.svg";
import SctrixSVG from "../assets/images/take a look/sctrix.svg";

// Import optrix icons
import CostPlanIcon from "../assets/images/Optrixicons/cost plan.svg";
import FiIcon from "../assets/images/Optrixicons/fi_18364700.svg";
import KpiIcon from "../assets/images/Optrixicons/kpi.svg";
import OnTimeIcon from "../assets/images/Optrixicons/on-time.svg";
import QualityIcon from "../assets/images/Optrixicons/quality.svg";
import StockLevelIcon from "../assets/images/Optrixicons/stock level.svg";
import ToolsIcon from "../assets/images/Optrixicons/tools.svg";
import TripsCostIcon from "../assets/images/Optrixicons/trips & cost.svg";

const solutions = [
  {
    id: 1,
    title: "On-time Delivery Analysis",
    description: "This examines delivery timelines to evaluate supply chain efficiency and service reliability. It tracks delays, identifies bottlenecks, and analyzes root causes. Businesses can use findings to optimize processes, set realistic KPIs, and improve logistics coordination. Enhanced on-time delivery performance boosts customer satisfaction, retention, and brand trust.",
    icon: OnTimeIcon
  },
  {
    id: 2,
    title: "Inventory Optimization",
    description: "Inventory optimization analyzes stock levels, turnover rates, and demand variability to strike the right balance between availability and cost. This project helps reduce excess inventory, minimize stockouts, and improve working capital utilization. Data-driven insights guide purchasing decisions, warehouse management, and distribution planning, ultimately enhancing profitability and customer satisfaction.",
    icon: StockLevelIcon
  },
  {
    id: 3,
    title: "Travel & Expenses",
    description: "Streamline and track business travel and expense data within unified dashboards to identify overspending, ensure compliance with corporate travel policies, and enhance financial accountability. Optimize budgeting, simplify reimbursements, and improve transparency across all expense management processes.",
    icon: TripsCostIcon
  },
  {
    id: 4,
    title: "Quality Analysis",
    description: "Monitor and enhance product and service quality using detailed Excel dashboards and trend analytics. Detect performance deviations early, minimize defects, and drive customer satisfaction by maintaining consistent quality standards across manufacturing, service delivery, and support functions.",
    icon: QualityIcon
  },
  {
    id: 5,
    title: "KPI Analytics",
    description: "Visualize, monitor, and track key business performance indicators through dynamic dashboards that align teams with organizational goals. Identify performance gaps, improve accountability, and drive continuous improvement using clear, data-backed insights that foster efficiency and measurable business growth.",
    icon: KpiIcon
  },
  {
    id: 6,
    title: "Finance Management",
    description: "Simplify complex financial data into clear, actionable insights using interactive dashboards and forecasting tools. Strengthen decision-making with advanced budgeting, cost variance, and profitability analysis that enables organizations to maintain fiscal discipline and strategic financial control.",
    icon: FiIcon
  },
  {
    id: 7,
    title: "Cost Modeling",
    description: "Develop dynamic cost models to simulate multiple business scenarios, analyze cost behavior, and forecast financial outcomes. Enhance decision-making for pricing, budgeting, and profitability with accurate data projections and scenario-based insights for optimal financial planning.",
    icon: CostPlanIcon
  },
  {
    id: 8,
    title: "Tool Optimization",
    description: "Increase operational efficiency by optimizing business tools through advanced Excel-based analytics. Identify underutilized resources, eliminate process bottlenecks, and enhance ROI by improving tool performance, user productivity, and overall organizational efficiency through continuous monitoring and optimization.",
    icon: ToolsIcon
  }
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const testimonials = [
    {
      id: 1,
      quote: "The best Webflow Templates",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure sint amet occaecat cupidatat non proident.",
      name: "Sophia Moore",
      title: "CEO at Webflow Agency",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      id: 2,
      quote: "The best Webflow Templates",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure sint amet occaecat cupidatat non proident.",
      name: "Sophia Moore",
      title: "CEO at Webflow Agency",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      quote: "The best Webflow Templates",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure sint amet occaecat cupidatat non proident.",
      name: "Sophia Moore",
      title: "CEO at Webflow Agency",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    },
    {
      id: 4,
      quote: "The best Webflow Templates",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure sint amet occaecat cupidatat non proident.",
      name: "Sophia Moore",
      title: "CEO at Webflow Agency",
      image:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="relative py-4 sm:py-12 md:py-16 lg:py-20 px-6 sm:px-8 md:px-12 lg:px-16 dark:text-white text-gray-900 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="dark:text-white text-gray-900">
              <path d="M16 2L18.5 13.5L16 16L13.5 13.5L16 2Z" fill="currentColor" opacity="0.8"/>
              <path d="M16 16L18.5 18.5L30 16L18.5 13.5L16 16Z" fill="currentColor"/>
              <path d="M16 16L13.5 18.5L2 16L13.5 13.5L16 16Z" fill="currentColor" opacity="0.6"/>
              <path d="M16 16L18.5 18.5L16 30L13.5 18.5L16 16Z" fill="currentColor" opacity="0.4"/>
            </svg>
            <h2 className="dark:text-white text-gray-900 text-4xl font-bold">Testimonial</h2>
          </div>
          <p className="dark:text-white text-gray-900 text-sm dark:opacity-80 opacity-90 ml-11">Don't take our word for it</p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-2xl p-8 shadow-lg relative">
                {/* Quote Mark */}
                <div className="absolute -top-3 left-8 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-serif">
                  "
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{testimonial.quote}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{testimonial.description}</p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.8)] transition-all duration-300" aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>

          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.8)] transition-all duration-300" aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button key={index} onClick={() => setCurrentIndex(index)} className={`h-2 rounded-full transition-all ${index === currentIndex ? 'w-8 dark:bg-white bg-gray-800' : 'w-2 dark:bg-white bg-gray-800 dark:bg-opacity-40 bg-opacity-40'}`} aria-label={`Go to slide ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Optrix = () => {
  const { theme } = useTheme();
  return (
    <>
      <main className="transition-colors duration-300" style={{ background: theme === 'dark' ? 'linear-gradient(to left, #1cb5e0, #000046)' : 'linear-gradient(to left, #cffafe, #e0f2fe)' }}>
        <Navigation />

        {/* Optrix Section */}
        <section className="relative z-20 flex flex-col pt-12 sm:pt-16 md:pt-20 lg:pt-20 pb-8 sm:pb-12 md:pb-16 lg:pb-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-center">
          {/* Decorative Elements */}

          <img
            src={smallcircle}
            alt="Inner Circle"
            className="absolute w-[85%] sm:w-[89%] md:w-[92%] lg:w-[95%] h-[85%] sm:h-[89%] md:h-[92%] lg:h-[95%] top-8 sm:top-12 md:top-16 lg:top-20 left-1/2 transform -translate-x-1/2 opacity-100"
          />
          <img
            src={midumcircle}
            alt="Inner Circle"
            className="absolute opacity-100 w-[95%] sm:w-[100%] md:w-[105%] lg:w-[110%] h-[120%] sm:h-[130%] md:h-[140%] lg:h-[150%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
          <div className="absolute inset-0 -z-10">
            {/* Stars */}

            <img
              src={sevenStar}
              alt="Star decoration"
              className="absolute w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 top-1/4 left-2 sm:left-4 md:left-6 lg:left-8 xl:left-12 object-contain opacity-50 md:opacity-70"
            />
            <img
              src={starImg}
              alt="Star decoration"
              className="absolute w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 top-[60%] sm:top-[55%] md:top-[50%] right-2 sm:right-4 md:right-8 lg:right-12 xl:right-16 object-contain opacity-60 md:opacity-80"
            />
            <img
              src={readyStar}
              alt="Star decoration"
              className="absolute w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 top-[65%] sm:top-[60%] md:top-[55%] right-4 sm:right-6 md:right-10 lg:right-14 xl:right-18 object-contain opacity-40 md:opacity-60"
            />
          </div>

          {/* Optrix Card */}
          <div className="relative z-10 mx-auto w-full max-w-4xl sm:max-w-5xl md:max-w-6xl lg:max-w-7xl p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 rounded-2xl sm:rounded-3xl dark:bg-[#0b2b4a]/40 bg-blue-50/90 backdrop-blur-sm border dark:border-white/10 border-gray-300/30 shadow-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 md:mb-10 lg:mb-12 xl:mb-12 text-left lg:text-left dark:text-white text-gray-900 tracking-tight font-inter">
              Optrix
            </h1>

            {/* Content + Image */}
            <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-6 lg:gap-8">
              {/* Text */}
              <div className="flex-1 dark:text-white text-gray-900 text-left space-y-4 sm:space-y-5">
                <p className="font-open-sans text-base sm:text-lg leading-[150%] tracking-[0.02em] font-normal dark:text-[#B6B6B6] text-gray-600">
                  <span className="font-bold text-base sm:text-lg" style={{ fontWeight: '700' }}>Optrix</span> unifies operational and financial analytics to improve overall business performance. It tracks delivery, inventory, expenses, and KPIs to highlight areas for optimization. With powerful dashboards, leaders can monitor performance and make informed decisions.
                </p>

              </div>

              {/* Image with glow and play button */}
              <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-xs xl:max-w-sm lg:-mt-16 xl:-mt-20">
                {/* Outer soft glow */}
                <div className="pointer-events-none absolute -top-3 -left-4 right-4 bottom-3 rounded-2xl bg-cyan-400/25 blur-xl" />
                {/* Extra corner glow */}
                <div className="pointer-events-none absolute -top-4 left-6 h-16 w-16 rounded-full bg-cyan-300/40 blur-xl" />
                {/* Framed image container */}
                <div className="relative rounded-2xl overflow-hidden ring-1 dark:ring-white/15 ring-gray-300/30 shadow-xl dark:bg-white/5 bg-gray-100/50">
                  <img
                    src={GroupPicture}
                    alt="People learning with laptops"
                    className="w-full h-[150px] sm:h-[180px] md:h-[200px] lg:h-[220px] xl:h-[240px] object-cover"
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full dark:bg-white/90 bg-white shadow-lg ring-2 dark:ring-cyan-300/60 ring-blue-400/60 flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#1fb6ff" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 5v14l11-7-11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-left">
              <p className="font-open-sans text-base sm:text-lg leading-[150%] tracking-[0.02em] dark:text-[#B6B6B6] text-gray-600 font-normal">With AI-driven insights, companies can optimize operations and improve financial performance. Optrix turns operational data into clear, actionable intelligence for smarter decision-making.</p>
            </div>
            <div className="mt-6 text-left">
              <p className="font-open-sans text-base sm:text-lg leading-[150%] tracking-[0.02em] dark:text-[#B6B6B6] text-gray-600 font-normal">
                Powered by advanced analytics and AI automation, Optrix continuously learns and adapts to operational patterns for sharper business insights and better performance outcomes.
              </p>
            </div>
          </div>

        </section>

        {/* Solutions Section */}
        <section className="relative py-4 sm:py-12 md:py-16 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 overflow-hidden">
          <img
            src={BgImg}
            alt="Background decoration"
            className="absolute top-[15%] sm:top-[20%] md:top-[25%] right-[-30%] sm:right-[-35%] md:right-[-40%] lg:right-[-45%] w-[120%] sm:w-[110%] md:w-[100%] lg:w-[90%] h-[70%] sm:h-[65%] md:h-[60%] lg:h-[55%] object-contain opacity-30 sm:opacity-40 md:opacity-50"
          />
          <div className="max-w-7xl mx-auto">
            <div className="space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
              {solutions.map((solution) => (
                <div key={solution.id} className="flex flex-col lg:flex-row items-center lg:items-start gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16">
                  {/* Icon Section */}
                  <div className="flex-shrink-0 flex flex-col items-center lg:items-start w-full lg:w-auto">
                    <div className="w-20 h-20 sm:w-22 sm:h-22 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 sm:mb-5 md:mb-6 shadow-lg">
                      <img 
                        src={solution.icon} 
                        alt={solution.title}
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 xl:w-20 xl:h-20 object-contain filter brightness-110"
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 text-center lg:text-left">
                    <h2 className="dark:text-white text-gray-900 mb-4 sm:mb-5 md:mb-6 lg:mb-8 font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-inter" style={{ fontSize: '31px', fontWeight: '700' }}>
                      {solution.title}
                    </h2>
                    <p className="dark:text-white text-gray-900 text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl leading-relaxed sm:leading-loose font-inter font-normal" style={{ fontSize: '16px' }}>
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonial Section */}
        <TestimonialCarousel />
        
        {/* Promo Screens Section */}
        <section className="relative py-4 sm:py-6 md:py-8 lg:py-10 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 dark:text-white text-gray-900 overflow-hidden">
          <div className="w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-4 sm:mb-6 md:mb-8 text-center">
              <h2 className="dark:text-white text-gray-900 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3 font-inter">Take a look</h2>
              <p className="dark:text-white text-gray-900 text-sm sm:text-base md:text-lg dark:opacity-80 opacity-90 font-inter px-4">See the developments that have occurred to Anatrix in the world</p>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
              {/* Left Column - Large Item - Marketrix */}
              <Link to="/marketrix" className="lg:col-span-1 flex flex-col cursor-pointer group">
                <div className="rounded-2xl overflow-hidden mb-3 sm:mb-4 transition-transform group-hover:scale-[1.02] duration-300">
                  <img 
                    src={MarketrixSVG} 
                    alt="Marketrix" 
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover rounded-2xl"
                  />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <h3 className="dark:text-white text-gray-900 text-lg sm:text-xl md:text-2xl font-bold font-inter leading-tight dark:group-hover:text-cyan-300 group-hover:text-blue-600 transition-colors">
                    Marketrix: Market Intelligence and Analytics
                  </h3>
                  <p className="dark:text-white text-gray-900 text-sm sm:text-base md:text-lg dark:opacity-80 opacity-90 font-inter leading-relaxed">
                    Gain comprehensive market insights with real-time data analysis
                    <br className="hidden sm:block" />
                    that identifies opportunities and strengthens competitive positioning.
                  </p>
                  <span className="dark:text-white text-gray-900 text-sm sm:text-base hover:underline font-inter transition-opacity hover:opacity-80 dark:group-hover:text-cyan-300 group-hover:text-blue-600 inline-block">
                    Read more →
                  </span>
                </div>
              </Link>

              {/* Right Column - Two Smaller Items */}
              <div className="lg:col-span-1 space-y-3 sm:space-y-4 md:space-y-6 flex flex-col">
                {/* Top Right Item - Logistrix */}
                <Link to="/logistrix" className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 items-start cursor-pointer group">
                  <div className="flex-shrink-0 w-full sm:w-auto transition-transform group-hover:scale-[1.02] duration-300">
                    <img 
                      src={LogistrixSVG} 
                      alt="Logistrix" 
                      className="w-full sm:w-44 md:w-48 lg:w-52 h-[180px] sm:h-[200px] md:h-[220px] object-cover rounded-2xl"
                    />
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold font-inter leading-tight group-hover:text-cyan-300 transition-colors">
                      Logistrix: Logistics and Supply Chain Analytics
                    </h3>
                    <p className="text-white text-xs sm:text-sm md:text-base opacity-80 font-inter leading-relaxed">
                      Optimize logistics operations with AI-driven route planning
                      <br className="hidden sm:block" />
                      and real-time supply chain insights for cost reduction.
                    </p>
                  </div>
                </Link>

                {/* Bottom Right Item - Sctrix */}
                <Link to="/sctrix" className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 items-start cursor-pointer group">
                  <div className="flex-shrink-0 w-full sm:w-auto transition-transform group-hover:scale-[1.02] duration-300">
                    <img 
                      src={SctrixSVG} 
                      alt="Sctrix" 
                      className="w-full sm:w-44 md:w-48 lg:w-52 h-[180px] sm:h-[200px] md:h-[220px] object-cover rounded-2xl"
                    />
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold font-inter leading-tight group-hover:text-cyan-300 transition-colors">
                      Sctrix: Travel, Quality, KPI and Finance Analytics
                    </h3>
                    <p className="text-white text-xs sm:text-sm md:text-base opacity-80 font-inter leading-relaxed">
                      Empower procurement with sourcing analytics and supplier insights
                      <br className="hidden sm:block" />
                      that drive smarter purchasing decisions and contract compliance.
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Ready to Transform Section */}
        <section className="flex items-center justify-center relative overflow-hidden px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-10">
          <div className="relative z-10 max-w-3xl sm:max-w-4xl md:max-w-5xl w-full text-center space-y-4 sm:space-y-5 md:space-y-6 py-4 sm:py-5 md:py-6">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-inter leading-tight">
              Ready to Transform with AI?
            </h2>
            <h3 className="text-lg font-normal text-center text-white font-inter px-2 sm:px-4">
              Let's discuss how <span className="font-semibold">Anatrix AI</span> can accelerate your digital transformation
              <br className="hidden sm:block" /> and unlock new possibilities for your business.
            </h3>

            {/* Email Form */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-2xl sm:max-w-3xl mx-auto px-2 sm:px-4">
              {/* Email Input */}
              <div className="flex items-center bg-none border border-blue-400/40 rounded-full px-4 sm:px-6 py-2 sm:py-3 w-full sm:w-[65%] transition hover:shadow-lg">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 text-lg"
                />
                <ArrowRight className="text-white" size={18} />
              </div>

              {/* Submit Button */}
              <button
                className="w-full sm:w-auto text-white font-medium px-6 sm:px-8 py-2 sm:py-3 rounded-full flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] transition-all transform hover:-translate-y-0.5 text-lg duration-300"
                style={{
                  background: 'linear-gradient(97.53deg, rgba(74, 147, 255, 0.2) 0%, rgba(47, 21, 98, 0.2) 82.21%)'
                }}
              >
                Submit a Form <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </main>

      
    </>
  );
};

export default Optrix;
