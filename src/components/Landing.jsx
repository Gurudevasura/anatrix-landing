import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import BusinessAnalyticsImage from "../assets/images/what we do/Business Analytics & Data Intelligence.svg";
import AIPoweredAutomationImage from "../assets/images/what we do/AI-Powered Automation.svg";
import GenAIModelDevImage from "../assets/images/what we do/GenAI & Model Development.svg";
import LanguageContentImage from "../assets/images/what we do/language & content intelligence.svg";
import DataEngineeringImage from "../assets/images/what we do/Data Engineering & Modeling.svg";

import { ArrowRight } from "lucide-react";
import Navigation from "./Navigation";
import GetStartedPopup from "./GetStartedPopup";
import ScheduleCallPopup from "./ScheduleCallPopup";
import TalkToAgentPopup from "./TalkToAgentPopup";
import Footer from "./Footer";

// Import icon images
import SalesFlowIcon from "../assets/images/saletrixicons/sales flow icon.svg";
import CustomerGroupsIcon from "../assets/images/saletrixicons/customer groups.svg";
import BuyingHabitsIcon from "../assets/images/saletrixicons/buying habits.svg";
import ChurnIcon from "../assets/images/saletrixicons/customer leaving.svg";
import FutureSalesIcon from "../assets/images/saletrixicons/future sales.svg";

// Import product icons
import SaletrixIcon from "../assets/images/Productsicons/saletrix.png";
import MarketrixIcon from "../assets/images/Productsicons/Marketrix.png";
import LogistrixIcon from "../assets/images/Productsicons/Logistrix.png";
import SctrixIcon from "../assets/images/Productsicons/Sctrix.png";
import OptrixIcon from "../assets/images/Productsicons/Optrix.png";
import HumatrixIcon from "../assets/images/Productsicons/Humatrix.png";
import AdsPromotionIcon from "../assets/images/marketrix icons/ads & promotion.svg";
import BasketIcon from "../assets/images/marketrix icons/basket.svg";
import CustomerMoodIcon from "../assets/images/marketrix icons/customer mood.svg";
import Layer1Icon from "../assets/images/marketrix icons/layer1.svg";
import MarketFactIcon from "../assets/images/marketrix icons/market fact.svg";
import NeedsSupplyIcon from "../assets/images/marketrix icons/needs & supply.svg";
import ProductTypesIcon from "../assets/images/marketrix icons/product types.svg";
import SocialBuzzIcon from "../assets/images/marketrix icons/social buzz.svg";
import DeliveryCostIcon from "../assets/images/logistrixicons/delivery cost.svg";
import FuelIcon from "../assets/images/logistrixicons/fuel.svg";
import RoutesIcon from "../assets/images/logistrixicons/routes.svg";
import BillsPayIcon from "../assets/images/Sctrixicons/bills and pay.svg";
import ComplianceIcon from "../assets/images/Sctrixicons/compliance.svg";
import MoneySpentIcon from "../assets/images/Sctrixicons/money spent.svg";
import SourcingIcon from "../assets/images/Sctrixicons/sourcing.svg";
import SuppliersIcon from "../assets/images/Sctrixicons/suppliers.svg";
import CostPlanIcon from "../assets/images/Optrixicons/cost plan.svg";
import FiIcon from "../assets/images/Optrixicons/fi_18364700.svg";
import KpiIcon from "../assets/images/Optrixicons/kpi.svg";
import OnTimeIcon from "../assets/images/Optrixicons/on-time.svg";
import QualityIcon from "../assets/images/Optrixicons/quality.svg";
import StockLevelIcon from "../assets/images/Optrixicons/stock level.svg";
import ToolsIcon from "../assets/images/Optrixicons/tools.svg";
import TripsCostIcon from "../assets/images/Optrixicons/trips & cost.svg";
import AttritionIcon from "../assets/images/humatrixicons/attrition.svg";
import ProductivityIcon from "../assets/images/humatrixicons/productivity.svg";


// Import whychoose icons
import EmergAiIcon from "../assets/images/whychoose/emerg Ai icon.svg";
import EndEndIcon from "../assets/images/whychoose/end-end icon.svg";
import EthicalAiIcon from "../assets/images/whychoose/ethical ai icon.svg";
import TailoredSoluIcon from "../assets/images/whychoose/tailored solu icon.svg";

// Import additional images


import StarImg from "../assets/images/star-img.png";
import SevenStar from "../assets/images/7star.png";
import BgImg from "../assets/images/bg-img.svg";
import ReadyStar from "../assets/images/ready-star.png";
import Looper3 from "../assets/images/Looper-3.png";
import currentCircle from "../assets/images/cutCircle.png";
import largecutCircle from "../assets/images/largecutCircle.png";

const solutions = [
  {
    title: "Saletrix",
    description: "Sales Forecasting and Analytics",
    icon: SaletrixIcon,
    route: "/saletrix"
  },
  {
    title: "Marketrix",
    description: "Market Intelligence and Analytics",
    icon: MarketrixIcon,
    route: "/marketrix"
  },
  {
    title: "Logistrix",
    description: "Logistics and Supply Chain Analytics",
    icon: LogistrixIcon,
    route: "/logistrix"
  },
  {
    title: "Sctrix",
    description: "Travel, Quality, KPI and Finance Analytics",
    icon: SctrixIcon,
    route: "/sctrix"
  },
  {
    title: "Optrix",
    description: "Cost Modeling and Optimization Analytics",
    icon: OptrixIcon,
    route: "/optrix"
  },
  {
    title: "Humatrix",
    description: "Spend Analytics and Contract Compliance",
    icon: HumatrixIcon,
    route: "/humatrix"
  },
];

const challenges = [
  // Saletrix challenges
  { title: "Sale Trend Analysis", desc: "Analyze historical sales data to identify trends and growth opportunities.", shortDesc: "Analyze historical sales data to identify trends and growth opportunities.", icon: SalesFlowIcon, route: "/saletrix" },
  { title: "Customer Segmentation", desc: "Customer segmentation divides the customer base into distinct groups based on demographics, behavior, purchase history, and preferences. This project helps businesses tailor marketing campaigns, personalize offers, and improve customer engagement. By understanding segment-level differences, organizations can optimize resource allocation, target high-value customers, and increase retention and lifetime value.", shortDesc: "Divide customers into groups for targeted marketing and engagement.", icon: CustomerGroupsIcon, route: "/saletrix" },
  { title: "Customer Purchase Patterns", desc: "This uncovers insights into customer buying behavior by analyzing purchase frequency, product combinations, and timing. It reveals cross-sell and upsell opportunities, seasonal buying habits, and loyalty drivers. Businesses can use these insights to refine product placement, bundle offers, and improve customer experience, ultimately driving revenue growth and market competitiveness.", shortDesc: "Uncover customer buying behavior and cross-sell opportunities.", icon: BuyingHabitsIcon, route: "/saletrix" },
  { title: "Customer Churn Prediction", desc: "The churn prediction uses machine learning and historical customer data to identify factors leading to customer attrition. It enables businesses to predict which customers are at risk of leaving and implement proactive retention strategies. By addressing churn drivers, organizations can reduce revenue loss, enhance satisfaction, and strengthen long-term relationships.", shortDesc: "Predict customer attrition risks and implement retention strategies.", icon: ChurnIcon, route: "/saletrix" },
  { title: "Sales Forecasting", desc: "Predict future sales trends with high precision using advanced Excel analytics to enable smarter demand planning, optimized inventory management, and proactive decision-making that helps organizations stay ahead of market fluctuations, ensuring consistent growth and profitability through data-driven foresight.", shortDesc: "Predict future sales trends with advanced analytics for better planning.", icon: FutureSalesIcon, route: "/saletrix" },

  // Marketrix challenges
  { title: "Market Intelligence", desc: "Gain a comprehensive 360° market view through real-time data insights that identify opportunities, assess competitive risks, and track market movements, enabling businesses to make informed strategic decisions that strengthen market presence, improve positioning, and maximize long-term competitive advantage.", shortDesc: "Gain comprehensive market insights for strategic decision-making.", icon: MarketFactIcon, color: "from-cyan-500 to-blue-600", route: "/marketrix" },
  { title: "Competitive Analytics", desc: "Benchmark performance against competitors using advanced analytics to uncover key differentiators, identify strategic gaps, and refine growth strategies. Empower leadership teams to make data-backed decisions that enhance competitive positioning, drive innovation, and sustain a lasting advantage in dynamic market conditions.", shortDesc: "Benchmark performance against competitors with advanced analytics.", icon: Layer1Icon, color: "from-orange-500 to-amber-600", route: "/marketrix" },
  { title: "Market Basket Analysis", desc: "Leverage advanced data modeling to uncover customer purchasing patterns, product affinities, and buying trends hidden in sales data. Strengthen cross-selling and upselling strategies, boost revenue potential, and enhance customer satisfaction with highly personalized product recommendations and data-driven merchandising.", shortDesc: "Uncover product affinities and cross-selling opportunities.", icon: BasketIcon, color: "from-teal-500 to-cyan-600", route: "/marketrix" },
  { title: "Social Media Response Analysis", desc: "Analyze customer sentiment and engagement across major social media platforms to convert unstructured social data into actionable insights. Strengthen brand presence, refine communication strategies, and enhance customer relationships through timely and data-driven response management and campaign optimization.", shortDesc: "Analyze social media sentiment for better brand management.", icon: SocialBuzzIcon, color: "from-pink-500 to-rose-600", route: "/marketrix" },
  { title: "Feedback Sentiment Analysis", desc: "This applies natural language processing (NLP) to analyze customer reviews, survey responses, and social media mentions. It classifies sentiments as positive, negative, or neutral to gauge customer satisfaction and brand perception. The insights help organizations identify service gaps, address concerns quickly, and strengthen customer relationships by aligning products and services with expectations.", shortDesc: "Analyze customer feedback sentiment using NLP technology.", icon: CustomerMoodIcon, color: "from-yellow-500 to-orange-600", route: "/marketrix" },
  { title: "Product Categorization", desc: "Product categorization organizes items into meaningful groups based on features, usage, or customer demand. This project leverages data analytics and AI to automate classification, streamline inventory management, and improve search accuracy in e-commerce. Accurate categorization enhances user experience, simplifies product discovery, and enables targeted marketing and sales strategies.", shortDesc: "Automate product classification for better inventory management.", icon: ProductTypesIcon, color: "from-slate-500 to-gray-600", route: "/marketrix" },
  { title: "Demand & Supply Gap", desc: "This evaluates discrepancies between customer demand and supply availability across regions and time periods. It helps businesses identify stock shortages, overstocking issues, and inefficiencies in supply chain planning. By balancing demand and supply, organizations can reduce costs, optimize logistics, and ensure timely product availability to maximize sales and customer satisfaction.", shortDesc: "Evaluate demand-supply gaps for optimal inventory planning.", icon: NeedsSupplyIcon, color: "from-blue-500 to-indigo-600", route: "/marketrix" },
  { title: "Marketing Campaign Analysis", desc: "Marketing campaign analysis assesses the effectiveness of promotional efforts across multiple channels. It tracks key metrics like conversion rate, ROI, and customer reach. By understanding which campaigns deliver the best results, businesses can refine messaging, allocate budgets effectively, and design targeted strategies that maximize brand visibility and customer engagement.", shortDesc: "Assess marketing campaign effectiveness across all channels.", icon: AdsPromotionIcon, color: "from-blue-500 to-indigo-600", route: "/marketrix" },

  // Logistrix challenges
  { title: "Route Optimisation", desc: "This focuses on analyzing transportation routes to reduce delivery times, costs, and fuel usage. By applying geospatial analytics and optimization algorithms, businesses can identify the most efficient paths. Route optimization enhances logistics efficiency, improves customer service with faster deliveries, and reduces operational expenses, contributing to sustainability and profitability goals.", shortDesc: "Optimize transportation routes for cost and time efficiency.", icon: RoutesIcon, color: "from-indigo-500 to-blue-600", route: "/logistrix" },
  { title: "Fuel Consumption", desc: "Fuel consumption analysis measures vehicle fuel usage across trips, drivers, and routes. This project identifies inefficiencies, excessive fuel use, and cost-saving opportunities. Insights guide fleet managers in adopting eco-driving practices, optimizing routes, and maintaining vehicles effectively. The outcome reduces expenses, improves environmental performance, and enhances operational efficiency in logistics and transportation.", shortDesc: "Analyze fuel consumption patterns for cost optimization.", icon: FuelIcon, color: "from-amber-500 to-yellow-600", route: "/logistrix" },
  { title: "Logistic Cost Reduction", desc: "Optimize supply chain and logistics operations using data-driven analysis to identify inefficiencies, reduce transportation costs, and improve route performance. Enhance on-time deliveries, resource utilization, and overall supply chain productivity through Excel-based modeling and performance dashboards.", shortDesc: "Optimize logistics operations for cost reduction and efficiency.", icon: DeliveryCostIcon, color: "from-emerald-500 to-green-600", route: "/logistrix" },
  { title: "On-time Delivery Analysis", desc: "This examines delivery timelines to evaluate supply chain efficiency and service reliability. It tracks delays, identifies bottlenecks, and analyzes root causes. Businesses can use findings to optimize processes, set realistic KPIs, and improve logistics coordination. Enhanced on-time delivery performance boosts customer satisfaction, retention, and brand trust.", shortDesc: "Examine delivery timelines for supply chain optimization.", icon: OnTimeIcon, color: "from-blue-500 to-cyan-600", route: "/logistrix" },
  { title: "Inventory Optimization", desc: "Inventory optimization analyzes stock levels, turnover rates, and demand variability to strike the right balance between availability and cost. This project helps reduce excess inventory, minimize stockouts, and improve working capital utilization. Data-driven insights guide purchasing decisions, warehouse management, and distribution planning, ultimately enhancing profitability and customer satisfaction.", shortDesc: "Optimize inventory levels for cost and availability balance.", icon: StockLevelIcon, color: "from-emerald-500 to-green-600", route: "/logistrix" },

  // Sctrix challenges
  { title: "Sourcing Analytics - Buyers", desc: "Empower procurement teams with actionable sourcing insights that enable data-driven negotiations, supplier evaluations, and cost optimization. Strengthen supplier relationships, improve procurement transparency, and drive smarter, value-based purchasing decisions using analytics-powered sourcing intelligence.", shortDesc: "Empower procurement teams with data-driven sourcing insights.", icon: SourcingIcon, color: "from-violet-500 to-purple-600", route: "/sctrix" },
  { title: "Supplier Performance", desc: "Evaluate supplier efficiency through scorecards, KPIs, and performance dashboards to enhance reliability and accountability. Strengthen partnerships, identify improvement areas, and drive supply chain excellence with consistent monitoring and data-backed performance assessment.", shortDesc: "Evaluate supplier efficiency with performance dashboards.", icon: SuppliersIcon, color: "from-rose-500 to-pink-600", route: "/sctrix" },
  { title: "Spend Analytics", desc: "Gain complete visibility into business spending patterns through structured data analysis. Identify cost leakage, track category-wise expenses, and uncover savings opportunities that enhance cost control, improve procurement efficiency, and strengthen financial governance.", shortDesc: "Gain visibility into spending patterns and cost optimization.", icon: MoneySpentIcon, color: "from-cyan-500 to-teal-600", route: "/sctrix" },
  { title: "Contract Compliance using AI", desc: "Automate contract compliance monitoring with AI-powered analytics to ensure legal integrity and reduce operational risks. Identify discrepancies, flag non-compliance issues, and safeguard business interests through intelligent, self-learning systems that enhance transparency and accountability.", shortDesc: "Automate contract compliance monitoring with AI analytics.", icon: ComplianceIcon, color: "from-orange-500 to-red-600", route: "/sctrix" },
  { title: "Payment Optimization", desc: "Streamline payment workflows using analytical insights to reduce delays, minimize transaction costs, and improve cash flow efficiency. Strengthen financial accuracy, ensure compliance, and enhance vendor satisfaction through optimized, error-free payment operations.", shortDesc: "Streamline payment workflows for better cash flow efficiency.", icon: BillsPayIcon, color: "from-green-500 to-emerald-600", route: "/sctrix" },
  { title: "Travel & Expenses", desc: "Streamline and track business travel and expense data within unified dashboards to identify overspending, ensure compliance with corporate travel policies, and enhance financial accountability. Optimize budgeting, simplify reimbursements, and improve transparency across all expense management processes.", shortDesc: "Streamline travel and expense tracking with unified dashboards.", icon: TripsCostIcon, color: "from-purple-500 to-indigo-600", route: "/sctrix" },

  // Optrix challenges
  { title: "Quality Analysis", desc: "Monitor and enhance product and service quality using detailed Excel dashboards and trend analytics. Detect performance deviations early, minimize defects, and drive customer satisfaction by maintaining consistent quality standards across manufacturing, service delivery, and support functions.", shortDesc: "Monitor product and service quality with trend analytics.", icon: QualityIcon, color: "from-orange-500 to-yellow-600", route: "/optrix" },
  { title: "KPI Analytics", desc: "Visualize, monitor, and track key business performance indicators through dynamic dashboards that align teams with organizational goals. Identify performance gaps, improve accountability, and drive continuous improvement using clear, data-backed insights that foster efficiency and measurable business growth.", shortDesc: "Visualize and track key performance indicators effectively.", icon: KpiIcon, color: "from-pink-500 to-rose-600", route: "/optrix" },
  { title: "Finance Management", desc: "Simplify complex financial data into clear, actionable insights using interactive dashboards and forecasting tools. Strengthen decision-making with advanced budgeting, cost variance, and profitability analysis that enables organizations to maintain fiscal discipline and strategic financial control.", shortDesc: "Simplify financial data into actionable insights and forecasts.", icon: FiIcon, color: "from-teal-500 to-cyan-600", route: "/optrix" },
  { title: "Cost Modeling", desc: "Develop dynamic cost models to simulate multiple business scenarios, analyze cost behavior, and forecast financial outcomes. Enhance decision-making for pricing, budgeting, and profitability with accurate data projections and scenario-based insights for optimal financial planning.", shortDesc: "Develop dynamic cost models for scenario-based planning.", icon: CostPlanIcon, color: "from-slate-500 to-gray-600", route: "/optrix" },
  { title: "Tool Optimization", desc: "Increase operational efficiency by optimizing business tools through advanced Excel-based analytics. Identify underutilized resources, eliminate process bottlenecks, and enhance ROI by improving tool performance, user productivity, and overall organizational efficiency through continuous monitoring and optimization.", shortDesc: "Optimize business tools for enhanced operational efficiency.", icon: ToolsIcon, color: "from-violet-500 to-purple-600", route: "/optrix" },

  // Humatrix challenges
  { title: "Employee Productivity Analytics", desc: "This measures workforce performance using KPIs such as task completion, efficiency, and time utilization. It identifies productivity trends, skill gaps, and process inefficiencies. Insights support targeted training, resource allocation, and performance improvement initiatives. By fostering a data-driven culture, businesses can boost overall efficiency, innovation, and employee engagement.", shortDesc: "Measure workforce performance with productivity analytics.", icon: ProductivityIcon, color: "from-blue-500 to-indigo-600", route: "/humatrix" },
  { title: "Employee Attrition & Retention", desc: "This analyzes workforce data to identify factors contributing to employee turnover. It predicts attrition risks and highlights retention drivers like compensation, career growth, and workplace culture. Organizations can design targeted retention strategies, improve HR policies, and reduce hiring costs. The analysis ensures workforce stability, engagement, and long-term organizational success.", shortDesc: "Analyze workforce data to predict and prevent employee turnover.", icon: AttritionIcon, color: "from-red-500 to-rose-600", route: "/humatrix" },
];

const Landing = () => {
  const { theme } = useTheme();
  const [selectedDescription, setSelectedDescription] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isSchedulePopupOpen, setIsSchedulePopupOpen] = useState(false);
  const [isTalkToAgentPopupOpen, setIsTalkToAgentPopupOpen] = useState(false);
  const [showAllChallenges, setShowAllChallenges] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const openModal = (description) => {
    setSelectedDescription(description);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDescription(null);
  };

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const openSchedulePopup = () => {
    setIsSchedulePopupOpen(true);
  };

  const closeSchedulePopup = () => {
    setIsSchedulePopupOpen(false);
  };

  const openTalkToAgentPopup = () => {
    setIsTalkToAgentPopupOpen(true);
  };

  const closeTalkToAgentPopup = () => {
    setIsTalkToAgentPopupOpen(false);
  };


  // Close popup when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (hoveredCardIndex !== null && window.innerWidth < 640) {
        const target = e.target;
        const isCard = target.closest('.challenge-card');
        const isPopup = target.closest('[style*="background: \'#1e3a8a\'"]');
        if (!isCard && !isPopup) {
          setHoveredCardIndex(null);
        }
      }
    };
    
    if (hoveredCardIndex !== null) {
      document.addEventListener('click', handleClickOutside);
      return () => {
        document.removeEventListener('click', handleClickOutside);
      };
    }
  }, [hoveredCardIndex]);

  // Handle scroll to section when navigating from other pages
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }, 100);
      }
    };

    // Check hash on component mount
    handleHashScroll();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashScroll);

    return () => {
      window.removeEventListener('hashchange', handleHashScroll);
    };
  }, []);

  return (
    <>
      <main className="transition-colors duration-300" style={{ background: theme === 'dark' ? 'linear-gradient(to right, #000046, #1cb5e0)' : 'linear-gradient(to right, #e0f2fe, #cffafe)' }}>
        <Navigation />

        <section className="relative z-20 flex flex-col items-center justify-center pt-12 sm:pt-16 md:pt-20 lg:pt-20 pb-8 sm:pb-12 md:pb-16 lg:pb-16 text-center px-3 sm:px-4 md:px-6 lg:px-8">
          {/* Decorative Elements */}
          <img
            src={currentCircle}
            alt="Inner Circle"
            className="absolute w-[100%] max-w-none h-[140%] top-[-15%] left-1/2 transform -translate-x-1/2"
          />
          <img
            src={largecutCircle}
            alt="Inner Circle"
            className="absolute w-[100%] max-w-none h-[180%] top-[-15%] left-1/2 transform -translate-x-1/2"
          />
          <div className="absolute inset-0 -z-10">
            {/* Stars */}
            <img
              src={StarImg}
              alt="Star decoration"
              className="absolute top-[25%] left-[15%] sm:left-[20%] w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 object-contain"
            />
            <img
              src={SevenStar}
              alt="Star decoration"
              className="absolute bottom-[32%] left-[8%] sm:left-[10%] w-3 h-3 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 object-contain"
            />

            <img
              src={StarImg}
              alt="Star decoration"
              className="absolute bottom-[-2.5%] right-[12%] sm:right-[16%] w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 object-contain"
            />
          </div>

          {/* Hero Content */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mt-8 sm:mt-12 md:mt-16 lg:mt-16 font-bold mb-3 sm:mb-4 md:mb-6 dark:text-white text-gray-900 text-center leading-[120%] sm:leading-[130%] tracking-normal font-inter px-1">
            Making data work smarter <span className="block">for you</span>
          </h1>

          <p className="max-w-2xl text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6 md:mb-8 text-center font-normal font-open-sans dark:text-white text-gray-900 px-2">
            From predictive analytics to real-time insights,{" "}
            <span className="font-bold text-lg text-[#F7F7FF]">Anatrix AI</span> empowers
            businesses to move with clarity and confidence.
          </p>

          {/* <div className="flex flex-col sm:flex-row gap-4">

            <button 
              onClick={openPopup}
              className="relative overflow-hidden text-white px-6 py-2 rounded-xl border border-blue-400/40  hover:scale-105 rounded-lg shadow-lg z-10">
              Get Started
            </button>
            <button 
              onClick={openSchedulePopup}
              className="relative overflow-hidden text-white px-6 py-2 rounded-xl border border-blue-400/40  hover:scale-105 rounded-lg shadow-lg z-10 active:scale-95">
              Get Scheduled
            </button>
          </div> */}
        </section>
            {/* your business challenge area */}
        <section className="relative z-20 mx-auto w-[99%] sm:w-[97%] md:w-[93%] lg:w-[85%] xl:w-[80%] p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl border dark:border-white/10 border-gray-300/30 overflow-visible" style={{ background: theme === 'dark' ? 'linear-gradient(45deg, #000428, #004e92)' : 'linear-gradient(45deg, #e0f2fe, #bae6fd)' }}>
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold mb-3 sm:mb-4 md:mb-6 lg:mb-8 text-center dark:text-white text-gray-900 font-inter px-1">
            Your Business Challenge Area?
          </h2>

          {/* Grid of Challenges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-1.5 sm:gap-2 md:gap-2 lg:gap-2.5 justify-center overflow-visible">
            {(showAllChallenges ? challenges : challenges.slice(0, 12)).map((item, index) => (
              <div
                key={index}
                className="group challenge-card flex flex-col items-center relative cursor-pointer overflow-visible"
                onMouseEnter={() => setHoveredCardIndex(index)}
                onMouseLeave={() => setHoveredCardIndex(null)}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  setHoveredCardIndex(index);
                }}
                onClick={(e) => {
                  // On mobile, if popup is showing, close it first, then navigate
                  if (hoveredCardIndex === index && window.innerWidth < 640) {
                    e.preventDefault();
                    setHoveredCardIndex(null);
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      window.location.href = item.route;
                    }, 300);
                  } else if (window.innerWidth >= 640) {
                    // Desktop: navigate directly
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.href = item.route;
                  }
                }}
              >
                {/* 3D Flip Card Container */}
                <div className="mb-1 sm:mb-2 md:mb-3 w-[120px] h-[120px] md:w-[150px] md:h-[150px] lg:w-[160px] lg:h-[160px] [perspective:600px]">
                  <div className="w-full h-full relative [transform-style:preserve-3d] transition-transform duration-500 ease-in-out group-hover:[transform:rotateY(180deg)]">
                    {/* Front Side - Icon */}
                    <div 
                      className="absolute inset-0 rounded-2xl [backface-visibility:hidden] flex items-center justify-center backdrop-blur-xl"
                      style={{
                        background: '#1e3a8a',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 0 12px rgba(30, 58, 138, 0.5), 0 0 12px rgba(30, 58, 138, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
                      }}
                    >
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-[70%] h-[70%] md:w-[75%] md:h-[75%] lg:w-[80%] lg:h-[80%] object-contain"
                      />
                    </div>

                    {/* Back Side - Short Description */}
                    <div 
                      className="absolute inset-0 rounded-2xl [backface-visibility:hidden] flex items-center justify-center p-1 md:p-2 border border-white/20 shadow-lg [transform:rotateY(180deg)]"
                      style={{
                        background: '#1e3a8a'
                      }}
                    >
                      <p 
                        className="text-[10px] md:text-[11px] lg:text-[14px] text-white text-center leading-[1.3] font-open-sans p-2"
                      >
                        click for more...
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm xl:text-base font-medium text-center text-white transition-all duration-300 font-open-sans leading-tight mb-0.5 sm:mb-1 md:mb-2 px-0.5 sm:px-1">
                  {item.title}
                </p>

                {/* Popup on Hover/Touch */}
                <div className={`fixed sm:absolute top-1/2 sm:top-auto sm:bottom-full left-1/2 -translate-x-1/2 -translate-y-1/2 sm:translate-y-0 sm:mt-0 sm:mb-3 w-[calc(100vw-3rem)] sm:w-[380px] md:w-[420px] lg:w-[480px] xl:w-[520px] max-w-[calc(100vw-3rem)] sm:max-w-none p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 rounded-xl shadow-2xl border border-white/20 backdrop-blur-xl transition-all duration-300 ease-in-out z-[100] pointer-events-none transform ${
                  hoveredCardIndex === index ? 'opacity-100 visible scale-100' : 'opacity-0 invisible scale-95 sm:group-hover:opacity-100 sm:group-hover:visible sm:group-hover:scale-100'
                }`} style={{ background: '#1e3a8a' }}>
                  <div className="relative">
                    {/* Arrow - hidden on mobile (centered popup), visible on desktop */}
                    <div className="hidden sm:block absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 border-r border-b border-white/20 rotate-45" style={{ background: '#1e3a8a' }}></div>
                    
                    {/* Title */}
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-5 font-inter text-left">
                      {item.title}
                    </h3>
                    
                    {/* Short Description */}
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 leading-relaxed font-open-sans text-left">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>




          {/* View All Button - Liquid Glass */}
          <div className="flex justify-center mt-2 sm:mt-3 md:mt-4 lg:mt-6">
            <button
              onClick={() => setShowAllChallenges(!showAllChallenges)}
              className="relative flex items-center overflow-hidden
                dark:text-white text-gray-900 px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 rounded-md sm:rounded-lg md:rounded-xl border dark:border-blue-400/40 border-blue-500/60  hover:scale-105 shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] dark:hover:shadow-[0_0_20px_rgba(59,130,246,0.8)] z-10 text-xs sm:text-sm md:text-base transition-shadow duration-300"
            >
              <span className="relative z-10">{showAllChallenges ? 'Show Less' : 'View All'}</span>
            </button>
          </div>
        </section>


        {/* Call to Action Section */}
        <section className="relative z-20 w-full py-12 sm:py-16 md:py-20 lg:py-24 flex items-center justify-center overflow-hidden">
          <img
            src={StarImg}
            alt="Star decoration"
            className="absolute top-4 sm:top-6 md:top-8 lg:top-10 left-[8%] sm:left-[10%] md:left-[12%] lg:left-[15%] w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 object-contain"
          />
          <img
            src={SevenStar}
            alt="Star decoration"
            className="absolute bottom-[30%] sm:bottom-[35%] md:bottom-[38%] lg:bottom-[40%] right-[8%] sm:right-[10%] md:right-[12%] lg:right-[15%] w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 object-contain"
          />
          <img
            src={BgImg}
            alt="Background decoration"
            className="absolute bottom-[-60%] sm:bottom-[-65%] md:bottom-[-70%] lg:bottom-[-80%] right-[-30%] sm:right-[-35%] md:right-[-38%] lg:right-[-40.5%] w-[200%] sm:w-[230%] md:w-[250%] lg:w-[280%] h-[150%] sm:h-[170%] md:h-[180%] lg:h-[200%] object-contain"
          />

          <div className="relative text-center z-10 py-4 sm:py-6 md:py-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-center dark:text-white text-gray-900 font-inter leading-tight">
              Ready to see AI in action for<br className="hidden sm:block" />
              <span className="sm:hidden"> </span>your industry?
            </h2>
            <p className="text-xs sm:text-sm md:text-base font-normal dark:text-white text-gray-900 text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 max-w-2xl mx-auto font-open-sans px-4 mt-4 sm:px-2">
              Explore our case studies and success stories across different sectors
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center">
              <button
                onClick={openTalkToAgentPopup}
                className="relative overflow-hidden px-4 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-3 md:py-4 rounded-md sm:rounded-lg md:rounded-xl border dark:border-white/20 border-gray-300/50 dark:bg-[#000428] bg-blue-50 backdrop-blur-2xl dark:text-white text-gray-900 font-normal text-sm sm:text-base md:text-lg lg:text-xl font-open-sans hover:scale-105 shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] z-10 transition-shadow duration-300">
                <span className="relative z-10">Talk to our agent</span>
                <span className="pointer-events-none absolute -inset-1 bg-gradient-to-r from-blue-400/10 via-cyan-300/10 to-purple-400/10 opacity-70" />
              </button>
            </div>
          </div>
        </section>


        <div id="products" className="text-center mx-auto w-full max-w-[95%] sm:max-w-[92%] md:max-w-[88%] lg:max-w-[90%] xl:max-w-[92%] p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 mb-6 sm:mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center mb-3 sm:mb-4 md:mb-6 dark:text-white text-gray-900 font-inter">
            Products
          </h2>
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 mx-auto w-full max-w-[95%] sm:max-w-[92%] md:max-w-[88%] lg:max-w-[90%] xl:max-w-[92%] p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 relative">

          {/* --star-- */}
          <img
            src={StarImg}
            alt="Star decoration"
            className="absolute bottom-[42%] left-[-20px] sm:left-[-25px] md:left-[-33px] w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 object-contain"
          />
          <img
            src={SevenStar}
            alt="Star decoration"
            className="absolute top-[45%] left-[-30px] sm:left-[-40px] md:left-[-50px] w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain"
          />


          {solutions.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl justify-center items-center transition-all p-4 sm:p-6 md:p-8 bg-[linear-gradient(#e0f2fe,#bae6fd)] dark:bg-[linear-gradient(#000428,#004e92)]"
            >
              {/* Content */}
              <div className="relative flex flex-col items-center text-center space-y-3 sm:space-y-4">
                {/* Icon */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-inner shadow-purple-500/30 group-hover:scale-110 transition-transform duration-500">
                  <img src={item.icon} alt={item.title} className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-center dark:text-white text-gray-900 tracking-wide transition-all duration-500 font-inter">
                  {item.title}
                </h3>

                {/* Description */}
                <div className="text-sm sm:text-base font-normal text-center dark:text-white text-gray-900 font-open-sans dark:text-[#898CA9] text-gray-600">
                  <span>{item.description}</span>
                </div>

                {/* CTA Button - Show for all cards */}
                <Link
                  to={item.route}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <button className="relative overflow-hidden bg-none px-4 sm:px-5 py-2 sm:py-2.5 text-sm sm:text-base md:text-lg font-semibold text-center font-open-sans hover:shadow-[0_0_20px_rgba(185,130,255,0.6)] transition-shadow duration-300">
                    <span className="relative text-[#B982FF]">Get Started →</span>
                  </button>
                </Link>

              </div>
            </div>
          ))}
        </div>
        </div>


        <div id="what-we-do" className="mx-auto w-[99%] sm:w-[97%] md:w-[93%] lg:w-[85%] xl:w-[80%] mt-16 sm:mt-24 md:mt-32 p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 text-center relative">
          {/* Star decorations */}
          <img
            src={ReadyStar}
            alt="Star decoration"
            className="absolute top-0 left-[5%] sm:left-[8%] md:left-[10%] w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 object-contain z-10"
          />
          <img
            src={SevenStar}
            alt="Star decoration"
            className="absolute top-[4%] sm:top-[5%] md:top-[6%] right-[5%] sm:right-[8%] md:right-[10%] w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain z-10"
          />
          <img
            src={SevenStar}
            alt="Star decoration"
            className="absolute top-[40%] sm:top-[42%] md:top-[43%] right-[1%] w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain z-10"
          />
          <img
            src={Looper3}
            alt="Background decoration"
            className="absolute top-[25%] sm:top-[28%] md:top-[30%] left-[-10%] sm:left-[-15%] md:left-[-20%] w-[50%] sm:w-[55%] md:w-[60%] h-[50%] sm:h-[55%] md:h-[60%] object-contain z-0"
          />

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-center dark:text-white text-gray-900 drop-shadow-lg mb-4 sm:mb-6 font-inter">Our Expertise</h2>
          <p className="text-sm sm:text-base md:text-lg dark:text-white text-gray-900 font-normal text-center mb-8 sm:mb-12 md:mb-16 max-w-4xl mx-auto font-open-sans px-2">
            Comprehensive AI and analytics solutions tailored to accelerate your digital transformation journey
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">

            {/* Row 1 */}
            <div className="space-y-6 ml-14 text-left">
              <h3 className="text-[31px] font-bold dark:text-white text-gray-900 font-inter">
                Business Analytics & Data Intelligence
              </h3>
              <ul className="space-y-4 dark:text-white text-gray-900">
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Predictive modeling & forecasting</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Data visualization & reporting</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Advanced analytics using ML & DL</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Strategic BI implementations</span></li>
              </ul>
            </div>
            <div className="relative flex justify-center items-center pt-2">
              <img src={BusinessAnalyticsImage} alt="Business Analytics & Data Intelligence" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain" />
            </div>

            {/* Row 2 */}

            <div className="relative flex justify-center items-center pt-2">
              <img src={AIPoweredAutomationImage} alt="AI-Powered Automation" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain" />
            </div>
            <div className="space-y-6 ml-14 text-left">
              <h3 className="text-[31px] font-bold dark:text-white text-gray-900 font-inter">
                AI-Powered Automation
              </h3>
              <ul className="space-y-4 dark:text-white text-gray-900">
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Intelligent document processing using OCR</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">AI-led business process transformation</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Process workflow automation using Agentic AI</span></li>
              </ul>
            </div>


            {/* Row 3 */}
            <div className="space-y-6 ml-14 text-left">
              <h3 className="text-[31px] font-bold dark:text-white text-gray-900 font-inter">
                GenAI & Model Development
              </h3>
              <ul className="space-y-4 dark:text-white text-gray-900">
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Generative AI application building</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">RAG (Retrieval-Augmented Generation) model building</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">NLP & regular expression automation</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Custom LLM integration & prompt optimization</span></li>
              </ul>
            </div>

            <div className="relative flex justify-center items-center pt-2">
              <img src={GenAIModelDevImage} alt="GenAI & Model Development" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain" />
            </div>

            {/* Row 4 */}
            <div className="relative flex justify-center items-center pt-2">
              <img src={LanguageContentImage} alt="Language & Content Intelligence" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain" />
            </div>
            <div className="space-y-6 ml-14 text-left">
              <h3 className="text-[31px] font-bold dark:text-white text-gray-900 font-inter">
                Language & Content Intelligence
              </h3>
              <ul className="space-y-4 dark:text-white text-gray-900">
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">AI-based content generation & augmentation</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">NLP for sentiment analysis, classification, & extraction</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Text vectorization & semantic search</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Language model fine-tuning</span></li>
              </ul>
            </div>


            {/* Row 5 */}
            <div className="space-y-6 ml-14 text-left">
              <h3 className="text-[31px] font-bold dark:text-white text-gray-900 font-inter">
                Data Engineering & Modeling
              </h3>
              <ul className="space-y-4 dark:text-white text-gray-900">
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">End-to-end data pipeline development</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Structured and unstructured data modeling</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Feature engineering & data preparation</span></li>
                <li className="flex items-start space-x-3"><span className="dark:text-white text-gray-900 text-xl">•</span><span className="font-open-sans font-normal text-base">Scalable model deployment</span></li>
              </ul>
            </div>
            <div className="relative flex justify-center items-center pt-2">
              <img src={DataEngineeringImage} alt="Data Engineering & Modeling" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain" />
            </div>


          </div>
        </div>


        {/* Why Choose Anatrix AI Section */}
        <section className="relative py-16 flex items-center justify-center overflow-hidden mx-auto w-[99%] sm:w-[97%] md:w-[93%] lg:w-[85%] xl:w-[80%] p-2 sm:p-3 md:p-4 lg:p-6 xl:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl  bg-[linear-gradient(#e0f2fe)] dark:bg-[linear-gradient(#000428,#004e92)] border-gray-300/30">
  

            {/* === Grid box background === */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:60px_60px] bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.1)_1px,transparent_1px)]" />

            {/* Background blur circles */}
            <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#2a3b57]/40 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#1b2860]/40 rounded-full blur-[120px]" />

            {/* Sparkle top-left shine */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-[conic-gradient(from_45deg,white_0deg,transparent_60deg)] rounded-full blur-[4px] opacity-90 rotate-45" />
            <div className="absolute top-1 left-1 w-8 h-8 bg-white rounded-full blur-[8px] opacity-90" />

            {/* Main content grid */}
            <div className="relative z-10 grid md:grid-cols-2 gap-10 p-8 md:p-14 items-center">
              {/* Left Side */}
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold dark:text-white text-gray-900 leading-tight font-inter">
                  Why Choose
                  <br />
                  <span className="block dark:text-white text-gray-900">Anatrix AI?</span>
                </h2>

                <p className="dark:text-slate-300 text-gray-700 max-w-md font-open-sans">
                  Combining deep technical expertise with business acumen to deliver AI
                  solutions that create real value
                </p>

                <button 
                  onClick={openPopup}
                  className="relative inline-flex items-center gap-3 px-6 py-3 rounded-lg dark:text-white text-gray-900 font-medium dark:bg-gradient-to-r dark:from-[#2a3b57] dark:to-[#1b2860] bg-gradient-to-r from-blue-100 to-cyan-100 backdrop-blur-md border dark:border-white/10 border-gray-300/30 dark:shadow-[0_0_20px_rgba(255,255,255,0.05)] shadow-[0_0_20px_rgba(0,0,0,0.1)] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] transition-all duration-300"
                >
                  <span>Get Scheduled</span>
                  <span className="relative w-3 h-3">
                    <span className="absolute inset-0 bg-white rounded-full animate-ping opacity-60" />
                    <span className="absolute inset-0 bg-white rounded-full" />
                  </span>
                </button>
              </div>

              {/* Right Side */}
              <div className="space-y-8">
                {[
                  {
                    title: "Expertise in Emerging AI Technologies:",
                    desc: "From GenAI to RAG-based systems and agentic workflows.",
                    icon: EmergAiIcon,
                  },
                  {
                    title: "Custom-Tailored Solutions:",
                    desc: "Designed around your business goals and operational needs.",
                    icon: TailoredSoluIcon,
                  },
                  {
                    title: "End-to-End Project Delivery:",
                    desc: "From ideation to deployment and monitoring.",
                    icon: EndEndIcon,
                  },
                  {
                    title: "Ethical AI Development:",
                    desc: "Prioritizing transparency, fairness, and explainability.",
                    icon: EthicalAiIcon,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="relative flex items-start gap-5 p-5 md:p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-white/10 transition duration-300"
                  >
                    {/* Icon block */}
                    <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-12 h-12 md:w-14 md:h-14 object-contain filter brightness-110 contrast-110"
                        onError={(e) => {
                          console.log('Icon failed to load:', item.icon);
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 pt-1">
                      <div className="font-semibold text-base md:text-lg dark:text-white text-gray-900 leading-tight font-inter">
                        {item.title}
                      </div>
                      <div className="text-sm md:text-base dark:text-slate-300 text-gray-700 mt-2 leading-relaxed font-open-sans">
                        {item.desc}
                      </div>
                    </div>

                    {/* Sparkle on 3rd card */}
                    {i === 2 && (
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-white/40 to-transparent blur-xl rounded-full opacity-80 animate-pulse" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          
        </section>




        {/* CTA Section */}
        <section id="support" className="flex items-center justify-center relative overflow-hidden w-full py-8 sm:py-12 md:py-16 lg:py-20">

          <div className="relative z-10 w-full text-center max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
            {/* Heading */}
            <h2 className="text-[50px] font-black dark:text-white text-gray-900 align-bottom font-inter mb-4 sm:mb-6">
              Ready to Transform with AI?
            </h2>
            <h3 className="text-base font-normal text-center dark:text-white text-gray-900 font-open-sans mb-8 sm:mb-10 md:mb-12">
              Let's discuss how <span className="font-semibold">Anatrix AI</span> can accelerate your digital transformation
              <br className="" /> and unlock new possibilities for your business.
            </h3>

            {/* Email Form */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 w-full max-w-2xl mx-auto">
              {/* Email Input */}
              {/* <div className="flex items-center bg-none border dark:border-blue-400/40 border-blue-500/60 rounded-full px-5 py-3 w-full md:w-[60%] transition hover:shadow-lg">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 bg-transparent outline-none dark:text-white text-gray-900 placeholder-gray-400 text-sm md:text-base font-open-sans"
                />
                <ArrowRight className="dark:text-white text-gray-900" size={20} />
              </div> */}

              {/* Submit Button */}
              <button
                onClick={openPopup}
                className="w-full md:w-auto dark:text-white text-gray-900 font-medium px-8 py-3 rounded-full flex items-center justify-center gap-2 dark:bg-[#000428] bg-blue-50 backdrop-blur-2xl border dark:border-white/20 border-gray-300/50 hover:shadow-xl hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] transition-all transform hover:-translate-y-0.5 font-open-sans duration-300"
              >
                Submit a Form <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
       
        <Footer />
      </main>

      
     

      {/* Description Popup Modal */}
      {
        isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center dark:bg-black bg-gray-900/50 dark:bg-opacity-50 bg-opacity-50 backdrop-blur-sm">
            <div className="relative dark:border border-white/20 border-gray-300/30 rounded-2xl p-8 max-w-2xl mx-4 max-h-[80vh] overflow-y-auto dark:bg-gray-900/90 bg-white/90 backdrop-blur-md">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 dark:text-white text-gray-900 dark:hover:text-gray-300 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Content */}
              <div className="pr-8">
                <h3 className="text-xl font-semibold dark:text-white text-gray-900 mb-4 font-inter">Description</h3>
                <p className="dark:text-[#898CA9] text-gray-700 leading-relaxed font-open-sans">
                  {selectedDescription}
                </p>
              </div>
            </div>
          </div>
        )
      }

      {/* Get Started Popup */}
      <GetStartedPopup isOpen={isPopupOpen} onClose={closePopup} />

      {/* Schedule Call Popup */}
      <ScheduleCallPopup isOpen={isSchedulePopupOpen} onClose={closeSchedulePopup} />

      {/* Talk to Agent Popup */}
      <TalkToAgentPopup isOpen={isTalkToAgentPopupOpen} onClose={closeTalkToAgentPopup} />
    </>
  );
};

export default Landing;