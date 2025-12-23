import React from "react";
import svgPaths from "../../imports/svg-39r0pqki9y";

export function VisaPackage() {
  const inclusions = [
    ["Emirates ID + medical tests", "Health insurance (1 year)", "WPS payroll setup + ATM salary card"],
    ["PRO services (full government paperwork handling)", "End-of-service dues processing", "Visa status notifications + 24/7 support"]
  ];

  return (
    <section className="py-10 bg-[#fafafa]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white border border-[#bdbdbd] rounded-[20px] p-5 md:p-10 shadow-sm transition-all">
          <h2 className="font-['Cormorant_Garamond'] font-bold text-[28px] md:text-[42px] text-[#184a2e] text-center mb-8 leading-tight">
            2-Year Helper Visa Package (One-time payment)
          </h2>

          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            {/* Option 1 */}
            <div className="bg-white border border-gray-200 rounded-[20px] p-6 flex flex-col justify-between h-full hover:shadow-md transition-all">
              <div>
                <span className="font-['Raleway'] font-bold text-[22px] md:text-[26px] text-[#333]">Option 1</span>
                <div className="mt-2 mb-6">
                  <div className="font-['Inter'] font-extrabold text-[32px] md:text-[44px] text-[#184a2e] tracking-tight">
                    AED 8,500 <span className="font-['Inter'] font-medium text-[16px] md:text-[20px] text-[#184a2e] ml-1 opacity-80">+ AED 150/month</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4 mt-auto">
                <p className="font-['Raleway'] text-[15px] md:text-[17px] text-[#184a2e] font-medium">
                  Standard payment plan with monthly installments.
                </p>
              </div>
            </div>

            {/* Option 2 - Best Value */}
            <div className="relative bg-white border-[4px] border-[#184a2e] rounded-[20px] p-6 flex flex-col justify-between h-full shadow-lg md:scale-[1.03] z-10 transition-all">
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#184a2e] text-white px-4 py-1.5 rounded-full font-['Inter'] font-bold text-[14px] md:text-[16px] shadow-sm uppercase tracking-wider">
                Best Value
              </div>
              <div>
                <span className="font-['Raleway'] font-bold text-[22px] md:text-[26px] text-[#333]">Option 2</span>
                <div className="mt-2">
                  <div className="font-['Inter'] font-extrabold text-[32px] md:text-[44px] text-[#184a2e] tracking-tight">
                    AED 10,900
                  </div>
                  <p className="font-['Inter'] font-medium text-[14px] md:text-[16px] text-[#184a2e] mt-1 opacity-80">
                    No monthly payments (Save AED 1,200)
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4 mt-8">
                <p className="font-['Raleway'] text-[15px] md:text-[17px] text-[#184a2e] font-semibold">
                  Pay upfront and save AED 1,200
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-['Raleway'] font-bold text-[20px] md:text-[24px] text-[#1d1e1d]">Included in the package:</h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
              {inclusions.flat().map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 font-['Raleway'] text-[15px] md:text-[17px] text-black/80">
                  <svg className="w-6 h-6 shrink-0 mt-0.5" viewBox="0 0 27 27" fill="none">
                    <path d={svgPaths.p1057500} fill="#3C9E63" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-12 pt-8 border-t border-gray-100 font-['Raleway'] text-[14px] md:text-[17px] text-[#184a2e] leading-relaxed opacity-70">
            We arrange a 2-year Tadbeer visa for a housekeeper or nanny. Complete handling of all steps — from medical tests and Emirates ID to WPS payroll and PRO services. The client doesn’t deal with paperwork.
          </p>
        </div>
      </div>
    </section>
  );
}