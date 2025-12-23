import React from "react";
import svgPaths from "../../imports/svg-39r0pqki9y";

export function MonthlyPackage() {
  const tableData = [
    { nationality: "Filipina", salary: "AED 3,500", benefits: "+AED 1,000" },
    { nationality: "Ethiopian", salary: "AED 3,000", benefits: "+AED 500" },
    { nationality: "Other African", salary: "AED 3,000", benefits: "+AED 500" },
  ];

  const inclusions = [
    <>Salary + setup of official payments through <strong className="font-bold">WPS payroll</strong></>,
    <>Full visa processing through <strong className="font-bold">Tadbeer</strong>, Emirates ID, medical tests, insurance</>,
    "Helper training + transportation to the client’s home",
  ];

  const benefits = [
    "Fast onboarding (helper can join quickly).",
    "Unlimited free replacements.",
    "24/7 support for the client and the helper.",
    "Zero paperwork. Zero deposit. Cancel anytime.",
  ];

  return (
    <section className="py-10 bg-[#fafafa]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white border border-[#bdbdbd] rounded-[20px] p-5 md:p-10 overflow-hidden shadow-sm">
          <h2 className="font-['Cormorant_Garamond'] font-bold text-[28px] md:text-[42px] text-[#184a2e] text-center mb-2 leading-tight">
            Monthly Package — Live-in Housekeeper / Nanny
          </h2>
          <p className="font-['Raleway'] font-semibold text-[18px] md:text-[22px] text-[#1d1e1d] text-center mb-8">
            Pricing (monthly)
          </p>

          {/* Pricing Table */}
          <div className="overflow-x-auto mb-6 -mx-5 md:mx-0">
            <div className="min-w-[500px] md:min-w-full border border-[#9f9f9f] rounded-[16px] overflow-hidden mx-5 md:mx-0">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#184a2e] text-white">
                    <th className="py-4 px-5 text-left font-['Raleway'] font-semibold text-[16px] md:text-[18px]">Nationality</th>
                    <th className="py-4 px-5 text-left font-['Raleway'] font-semibold text-[16px] md:text-[18px]">Monthly Salary</th>
                    <th className="py-4 px-5 text-left font-['Raleway'] font-semibold text-[16px] md:text-[18px]">Government Benefits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {tableData.map((row, idx) => (
                    <tr key={idx} className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-5 font-['Raleway'] text-[15px] md:text-[17px] text-[#184a2e] font-medium">{row.nationality}</td>
                      <td className="py-4 px-5 font-['Raleway'] text-[15px] md:text-[17px] text-[#184a2e]">{row.salary}</td>
                      <td className="py-4 px-5 font-['Raleway'] text-[15px] md:text-[17px] text-[#184a2e]">{row.benefits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="font-['Raleway'] text-[14px] md:text-[16px] text-[#5e5e5e] mb-10 italic">
            *Government mandated benefits include: annual leave & flight ticket, gratuity, medical insurance, etc.
          </p>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Included */}
            <div>
              <h3 className="font-['Raleway'] font-bold text-[20px] md:text-[24px] text-[#1d1e1d] mb-4">Included:</h3>
              <ul className="space-y-3">
                {inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 font-['Raleway'] text-[15px] md:text-[17px] text-black/80">
                    <svg className="w-6 h-6 shrink-0 mt-0.5" viewBox="0 0 27 27" fill="none">
                      <path d={svgPaths.p1057500} fill="#3C9E63" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-['Raleway'] font-bold text-[20px] md:text-[24px] text-[#1d1e1d] mb-4">Benefits:</h3>
              <ul className="space-y-3">
                {benefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 font-['Raleway'] text-[15px] md:text-[17px] text-black/80">
                    <svg className="w-6 h-6 shrink-0 mt-0.5" viewBox="0 0 27 27" fill="none">
                      <path d={svgPaths.p1057500} fill="#3C9E63" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 pt-8 border-t border-gray-100 font-['Raleway'] text-[14px] md:text-[17px] text-[#184a2e] leading-relaxed opacity-70">
            Selection and processing of a live-in housekeeper or nanny in Dubai: Tadbeer visa, medical tests, Emirates ID, insurance, and WPS payroll setup. The helper lives at the client’s home and works exclusively for their family. No upfront payment, no deposit, free replacements.
          </p>
        </div>
      </div>
    </section>
  );
}