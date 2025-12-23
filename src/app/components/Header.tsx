import React from "react";
import svgPaths from "../../imports/svg-39r0pqki9y";
import imgEllipse26 from "@/assets/2c5f84cb0abc932b4aaf8b0c771bc3278caae451.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 md:px-10 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4 md:gap-8 overflow-x-auto no-scrollbar">
        {/* Logo */}
        <div className="h-12 w-16 md:h-16 md:w-20 shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 102 80.0021">
            <g id="Layer 1">
              <path d={svgPaths.p3a588680} fill="url(#header_logo_paint0)" id="Vector" />
              <path d={svgPaths.p1e3f2d00} fill="url(#header_logo_paint1)" id="Vector_2" />
              <g id="Group">
                <path d={svgPaths.p1aa4b100} fill="#173F36" id="Vector_3" />
                <path d={svgPaths.p29308a80} fill="#173F36" id="Vector_4" />
                <path d={svgPaths.p3fd000c0} fill="#173F36" id="Vector_5" />
                <path d={svgPaths.p22231280} fill="#173F36" id="Vector_6" />
                <path d={svgPaths.p8eef400} fill="#173F36" id="Vector_7" />
              </g>
              <path d={svgPaths.p3e552100} fill="#173F36" id="Text" />
              <path d={svgPaths.p15541100} fill="url(#header_logo_paint2)" id="Vector_8" />
            </g>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="header_logo_paint0" x1="87.0015" x2="102" y1="78.1421" y2="78.1421">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="header_logo_paint1" x1="0" x2="14.9985" y1="0.00109331" y2="0.00109331">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="header_logo_paint2" x1="16.4313" x2="85.5687" y1="78.0237" y2="78.0237">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {["HOME", "Housemaids", "Visa", "Affiliates", "About us"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-['Raleway'] font-medium text-[14px] text-[#1d1e1d] hover:text-[#184a2e] transition-colors uppercase whitespace-nowrap"
            >
              {item}
            </a>
          ))}
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-['Raleway'] font-medium text-[14px] text-[#1d1e1d] uppercase">English</span>
            <svg className="w-2.5 h-1.5" viewBox="0 0 11.4142 7.12132" fill="none">
              <path d={svgPaths.p7dd9940} stroke="#1D1E1D" strokeWidth="2" />
            </svg>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* User / WhatsApp / Call */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
            <img src={imgEllipse26} alt="User" className="w-full h-full object-cover" />
          </div>

          <a href="#" className="flex items-center gap-2 bg-[#4CAF50]/5 px-4 py-2 rounded-full hover:bg-[#4CAF50]/10 transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 44 44" fill="none">
              <path d={svgPaths.p191b1980} fill="#4CAF50" />
            </svg>
            <span className="hidden xl:inline font-['Raleway'] font-semibold text-[#4caf50] text-[14px]">Write us</span>
          </a>

          <div className="flex items-center gap-2 bg-[#184a2e]/5 pl-2 pr-4 py-2 rounded-full border border-transparent hover:border-[#184a2e]/20 transition-all">
            <div className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-[#184a2e]">
              <svg className="w-5 h-5" viewBox="0 0 22 22" fill="none">
                <path d={svgPaths.p3d9aac80} fill="#184A2E" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-['Inter'] text-[10px] text-[#1d1e1d]/60">Call</span>
              <span className="font-['Raleway'] font-medium text-[14px] text-[#1d1e1d] whitespace-nowrap">+971 (4) 549 7300</span>
            </div>
          </div>
        </div>

        <button className="bg-[#184a2e] text-white px-4 py-2 rounded-lg font-['Raleway'] font-medium text-[14px] uppercase hover:bg-[#133a24] transition-colors">
          App coming soon
        </button>
      </div>
    </header>
  );
}