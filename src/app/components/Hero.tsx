import React from "react";
import imgImage from "@/assets/108f57ffb40b34e6ce5404005775d86960547a10.png";

export function Hero() {
  return (
    <section className="relative w-full h-[600px] md:h-[800px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={imgImage} alt="Hero Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#184a2e]/40 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 md:px-10 h-full flex flex-col md:flex-row items-center justify-between py-20">
        {/* Text Content */}
        <div className="max-w-2xl text-white mb-12 md:mb-0">
          <h1 className="font-['Cormorant_Garamond'] font-bold text-[60px] md:text-[96px] leading-[1.1] capitalize mb-6">
            Let Us Help You <br /> With Your Needs
          </h1>
          <p className="font-['Raleway'] font-semibold text-[20px] md:text-[26px] leading-relaxed opacity-90">
            From finding the right helper to handling documentation and training — choose the service that suits your current need.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-6 w-full md:w-auto">
          {[
            { text: "Book A Helper", color: "bg-[#184a2e]" },
            { text: "Apply For Visa", color: "bg-[#184a2e]", offset: "md:ml-20" },
            { text: "Train Your Staff", color: "bg-[#184a2e]" },
          ].map((btn, idx) => (
            <button
              key={btn.text}
              className={`
                ${btn.color} ${btn.offset || ""} 
                text-white font-['Raleway'] font-semibold text-[24px] md:text-[32px] 
                px-10 py-6 md:px-16 md:py-8 rounded-full 
                shadow-xl hover:scale-105 transition-transform text-center
              `}
            >
              {btn.text}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
