import React from "react";
import { NannySearchShowcase } from "./NannySearchShowcase";

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-10 flex flex-col items-center">
        <h2 className="font-['Cormorant_Garamond'] font-bold text-[40px] md:text-[60px] text-[#184a2e] text-center mb-12 capitalize leading-tight">
          How it works
        </h2>

        {/* Feature Preview Area - Now Manually Coded */}
        <div className="w-full flex justify-center mb-16">
          <NannySearchShowcase />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {[
            { text: "Book a Helper", active: true },
            { text: "Apply for Visa", active: false },
            { text: "Train Your Staff", active: false },
          ].map((btn, idx) => (
            <button
              key={idx}
              className={`
                px-8 py-4 md:px-12 md:py-6 rounded-xl font-['Raleway'] font-semibold text-[20px] md:text-[26px] transition-all
                ${btn.active ? "bg-[#184a2e] text-white" : "bg-[#f8f8f8] text-[#184a2e] hover:bg-gray-100"}
              `}
            >
              {btn.text}
            </button>
          ))}
        </div>

        {/* Final CTA */}
        <button className="bg-[#184a2e] text-white px-12 py-4 rounded-full font-['Raleway'] font-medium text-[20px] uppercase hover:bg-[#133a24] transition-all">
          Book Now
        </button>
      </div>
    </section>
  );
}