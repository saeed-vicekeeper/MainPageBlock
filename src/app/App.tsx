import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MonthlyPackage } from "./components/MonthlyPackage";
import { VisaPackage } from "./components/VisaPackage";
import { HowItWorks } from "./components/HowItWorks";
import svgPaths from "../imports/svg-39r0pqki9y";
import "../styles/fonts.css";
import "../styles/theme.css";

export default function App() {
  return (
    <div className="relative min-h-screen bg-white font-['Raleway'] overflow-x-hidden">
      {/* Decorative Background */}
      <div className="absolute top-[-140px] left-[-10px] w-full max-w-[1850px] aspect-[1847/1877] -z-10 pointer-events-none opacity-20">
        <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1847.52 1877">
          <path d={svgPaths.p293ad040} fill="#1F5135" fillOpacity="0.08" opacity="0.2" />
        </svg>
      </div>

      <Header />
      
      <main>
        <Hero />
        
        {/* Decorative gap filler or transition if needed */}
        <div className="h-20 bg-gradient-to-b from-transparent to-[#fafafa]" />
        
        <MonthlyPackage />
        
        <VisaPackage />
        
        <HowItWorks />
      </main>
    </div>
  );
}