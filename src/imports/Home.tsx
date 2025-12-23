import svgPaths from "./svg-39r0pqki9y";
import clsx from "clsx";
import imgNannySec1100X510 from "@/assets/ef95db96ce69a20e2cecac1340ece008c954735a.png";
import imgRectangle15152 from "@/assets/bfbf0c9b613d3c43a07a4e714485a38866cca9b4.png";
import imgImage from "@/assets/108f57ffb40b34e6ce5404005775d86960547a10.png";
import imgEllipse26 from "@/assets/2c5f84cb0abc932b4aaf8b0c771bc3278caae451.png";
type BackgroundImage5Props = {
  additionalClassNames?: string;
};

function BackgroundImage5({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage5Props>) {
  return (
    <div className={additionalClassNames}>
      <VectorBackgroundImage additionalClassNames="relative shrink-0" />
      <div className="flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[32px] text-black text-nowrap tracking-[-0.96px]">
        <p className="leading-[1.2]">{children}</p>
      </div>
    </div>
  );
}
type BackgroundImage4Props = {
  additionalClassNames?: string;
};

function BackgroundImage4({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage4Props>) {
  return <BackgroundImage5 additionalClassNames={clsx("absolute content-stretch flex gap-[14px] items-center left-[69px]", additionalClassNames)}>{children}</BackgroundImage5>;
}
type BackgroundImage3Props = {
  additionalClassNames?: string;
};

function BackgroundImage3({ children, additionalClassNames = "" }: React.PropsWithChildren<BackgroundImage3Props>) {
  return <BackgroundImage5 additionalClassNames={clsx("content-stretch flex gap-[14px] items-center relative shrink-0", additionalClassNames)}>{children}</BackgroundImage5>;
}
type BackgroundImageAndText5Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText5({ text, additionalClassNames = "" }: BackgroundImageAndText5Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center", additionalClassNames)}>
      <div className="flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#184a2e] text-[26px] text-nowrap tracking-[-0.78px]">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </div>
  );
}

function BackgroundImage2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center pl-[10px] pr-[40px] py-[10px] relative w-full">{children}</div>
      </div>
    </div>
  );
}
type BackgroundImageAndText4Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText4({ text, additionalClassNames = "" }: BackgroundImageAndText4Props) {
  return (
    <div className={clsx("absolute bg-[#184a2e] content-stretch flex items-center justify-center px-[60px] py-[30px] rounded-[90px]", additionalClassNames)}>
      <div className="capitalize flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[32px] text-nowrap text-white tracking-[-0.64px]">
        <p className="leading-[1.5]">{text}</p>
      </div>
    </div>
  );
}
type BackgroundImage1Props = {
  additionalClassNames?: string;
};

function BackgroundImage1({ additionalClassNames = "" }: BackgroundImage1Props) {
  return (
    <div className={clsx("h-0 w-[556.47px]", additionalClassNames)}>
      <div className="absolute inset-[-1.2px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 556.47 1.19929">
          <g id="Frame 35285">
            <line id="Line 5" stroke="var(--stroke-0, black)" strokeWidth="1.19929" x2="556.47" y1="0.599644" y2="0.599644" />
          </g>
        </svg>
      </div>
    </div>
  );
}
type BackgroundImageAndText3Props = {
  text: string;
  additionalClassNames?: string;
};

function BackgroundImageAndText3({ text, additionalClassNames = "" }: BackgroundImageAndText3Props) {
  return (
    <div className={clsx("content-stretch flex items-center justify-center overflow-clip", additionalClassNames)}>
      <div className="flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#333] text-[38.377px] text-nowrap tracking-[-1.1513px]">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </div>
  );
}
type VectorBackgroundImageProps = {
  additionalClassNames?: string;
};

function VectorBackgroundImage({ additionalClassNames = "" }: VectorBackgroundImageProps) {
  return (
    <div className={clsx("size-[26.667px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.6667 26.6667">
        <path d={svgPaths.p1057500} fill="var(--fill-0, #3C9E63)" id="Vector" />
      </svg>
    </div>
  );
}
type BackgroundImageAndText2Props = {
  text: string;
};

function BackgroundImageAndText2({ text }: BackgroundImageAndText2Props) {
  return (
    <BackgroundImage2>
      <div className="flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#184a2e] text-[26px] text-nowrap tracking-[-0.78px]">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </BackgroundImage2>
  );
}
type BackgroundImageAndText1Props = {
  text: string;
};

function BackgroundImageAndText1({ text }: BackgroundImageAndText1Props) {
  return (
    <BackgroundImage2>
      <div className="flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[26px] text-nowrap text-white tracking-[-0.78px]">
        <p className="leading-[1.2]">{text}</p>
      </div>
    </BackgroundImage2>
  );
}
type BackgroundImageAndTextProps = {
  text: string;
};

function BackgroundImageAndText({ text }: BackgroundImageAndTextProps) {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex items-center justify-center p-[16.581px] relative rounded-[8.291px] shrink-0">
      <div className="flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#184a2e] text-[26.53px] text-nowrap tracking-[-0.5306px]">
        <p className="leading-[1.5]">{text}</p>
      </div>
    </div>
  );
}
type NannySec1100X510BackgroundImageProps = {
  additionalClassNames?: string;
};

function NannySec1100X510BackgroundImage({ additionalClassNames = "" }: NannySec1100X510BackgroundImageProps) {
  return (
    <div className={clsx("absolute h-[216px] left-[282px] rounded-[9px] w-[239px]", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[9px] size-full" src={imgRectangle15152} />
    </div>
  );
}
type BackgroundImageProps = {
  text: string;
  text1: string;
  text2: string;
  additionalClassNames?: string;
};

function BackgroundImage({ text, text1, text2, additionalClassNames = "" }: BackgroundImageProps) {
  return (
    <div className={clsx("absolute content-stretch flex flex-col gap-[16px] items-start leading-[0] left-[160px] text-white w-[633px]", additionalClassNames)}>
      <div className="capitalize flex flex-col font-['Cormorant_Garamond:Bold',sans-serif] justify-center leading-none not-italic relative shrink-0 text-[96px] text-nowrap tracking-[-2.88px]">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
      <div className="flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[26px] w-[622px]">
        <p className="leading-[1.5]">{text2}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <div className="absolute h-[1877px] left-[-7px] top-[-143px] w-[1847.52px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1847.52 1877">
          <path d={svgPaths.p293ad040} fill="var(--fill-0, #1F5135)" fillOpacity="0.08" id="Vector 218" opacity="0.2" />
        </svg>
      </div>
      <div className="absolute flex inset-[0.57%_5.21%_97.49%_5.21%] items-center justify-center">
        <div className="flex-none h-[87.116px] rotate-[180deg] scale-y-[-100%] w-[1720px]">
          <div className="rounded-[36px] shadow-[0px_0px_76px_0px_rgba(0,0,0,0.12)] size-full" data-name="Screenshot (787) 2" />
        </div>
      </div>
      <BackgroundImage text="Let us help you" text1="with your needs" text2="From finding the right helper to handling documentation and training — choose the service that suits your current need." additionalClassNames="top-[457px]" />
      <div className="absolute content-stretch flex flex-col items-center left-[100px] top-[3461px] w-[1720px]">
        <div className="content-stretch flex flex-col gap-[49.744px] items-center relative shrink-0 w-[1426px]">
          <div className="capitalize flex flex-col font-['Cormorant_Garamond:Bold',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#184a2e] text-[59.693px] text-center w-[min-content]">
            <p className="leading-none">How it works</p>
          </div>
          <div className="h-[510px] overflow-clip relative shrink-0 w-[1100px]" data-name="Nanny Sec (1100x510)">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgNannySec1100X510} />
            <NannySec1100X510BackgroundImage additionalClassNames="top-[276px]" />
            <NannySec1100X510BackgroundImage additionalClassNames="top-[13px]" />
          </div>
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
            <div className="[grid-area:1_/_1] bg-[#184a2e] content-stretch flex h-[54.719px] items-center justify-center ml-[234.67px] mt-[156.89px] pl-[55px] pr-[36.479px] py-0 relative rounded-[66.326px]">
              <div className="capitalize flex flex-col font-['Raleway:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18.24px] text-center text-nowrap text-white">
                <p className="leading-[1.2]">Book Now</p>
              </div>
            </div>
            <div className="[grid-area:1_/_1] content-stretch flex gap-[16.581px] items-center ml-0 mt-0 relative">
              <div className="bg-[#184a2e] content-stretch flex items-center justify-center p-[16.581px] relative rounded-[8.291px] shrink-0">
                <div className="flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[26.53px] text-nowrap text-white tracking-[-0.5306px]">
                  <p className="leading-[1.5]">Book a Helper</p>
                </div>
              </div>
              <BackgroundImageAndText text="Apply for Visa" />
              <BackgroundImageAndText text="Train Your Staff" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid h-[1325px] left-[calc(50%+0.5px)] overflow-clip rounded-[20px] top-[986px] translate-x-[-50%] w-[1689px]" data-name="Monthly_pkg">
        <VectorBackgroundImage additionalClassNames="absolute left-[69px] top-[1086.67px]" />
        <div className="absolute flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] left-[109.67px] text-[32px] text-black text-nowrap top-[1100px] tracking-[-0.96px] translate-y-[-50%]">
          <p className="leading-[1.2]">{`Zero paperwork. Zero deposit. Cancel anytime. `}</p>
        </div>
        <div className="absolute flex flex-col font-['Cormorant_Garamond:Bold',sans-serif] justify-center leading-[0] left-[calc(50%-552.5px)] not-italic text-[#184a2e] text-[60px] top-[81px] tracking-[-1.8px] translate-y-[-50%] w-[1103px]">
          <p className="leading-[1.2]">Monthly Package — Live-in Housekeeper / Nanny</p>
        </div>
        <div className="absolute flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[calc(50%-121.5px)] text-[#1d1e1d] text-[32px] top-[162px] tracking-[-0.96px] translate-y-[-50%] w-[242px]">
          <p className="leading-[1.2]">Pricing (monthly)</p>
        </div>
        <div className="absolute bg-white left-[69px] rounded-[20px] top-[207px] w-[1549px]" data-name="Table_PKG">
          <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] w-full">
            <div className="bg-[#184a2e] content-stretch flex h-[73px] items-center relative shrink-0 w-full">
              <BackgroundImageAndText1 text="Nationality" />
              <BackgroundImageAndText1 text="Monthly Salary" />
              <BackgroundImageAndText1 text="Government Benefits" />
            </div>
            <div className="content-stretch flex h-[73px] items-center relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#737373] border-[0px_0px_0.5px] border-solid inset-0 pointer-events-none" />
              <BackgroundImageAndText2 text="Filipina" />
              <BackgroundImageAndText2 text="AED 3,500" />
              <BackgroundImageAndText2 text="+AED 1,000" />
            </div>
            <div className="content-stretch flex h-[73px] items-center relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[#737373] border-[0px_0px_0.5px] border-solid inset-0 pointer-events-none" />
              <BackgroundImageAndText2 text="Ethiopian" />
              <BackgroundImageAndText2 text="AED 3,000" />
              <BackgroundImageAndText2 text="+AED 500" />
            </div>
            <div className="content-stretch flex h-[73px] items-center relative shrink-0 w-full">
              <BackgroundImageAndText2 text="Other African" />
              <BackgroundImageAndText2 text="AED 3,000" />
              <BackgroundImageAndText2 text="+AED 500" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border-[#9f9f9f] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[20px]" />
        </div>
        <div className="absolute flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] left-[69px] text-[#5e5e5e] text-[24px] top-[546.5px] tracking-[-0.72px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.2]">{`*Government mandated benefits include: annual leave & flight ticket, gratuity, medical insurance, etc.`}</p>
        </div>
        <div className="absolute flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[69px] text-[#1d1e1d] text-[32px] top-[613px] tracking-[-0.96px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.2]">Included:</p>
        </div>
        <div className="absolute flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[69px] text-[#1d1e1d] text-[32px] top-[871px] tracking-[-0.96px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.2]">Benefits:</p>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[20px] h-[154px] items-start left-[69px] top-[665px] w-[1048px]" data-name="Whats_included">
          <BackgroundImage3>
            <span>{`Salary + setup of official payments through `}</span>
            <span className="font-['Raleway:Bold',sans-serif] font-bold">WPS payroll</span>&nbsp;
          </BackgroundImage3>
          <BackgroundImage3 additionalClassNames="w-full">
            <span>{`Full visa processing through `}</span>
            <span className="font-['Raleway:Bold',sans-serif] font-bold">Tadbeer,</span>
            <span>{` Emirates ID, medical tests, insurance `}</span>
          </BackgroundImage3>
          <BackgroundImage3 additionalClassNames="w-[750px]">{`Helper training + transportation to the client’s home `}</BackgroundImage3>
        </div>
        <BackgroundImage4 additionalClassNames="top-[923px]">{`Fast onboarding (helper can join quickly). `}</BackgroundImage4>
        <BackgroundImage4 additionalClassNames="top-[975px] w-[1048px]">{`Unlimited free replacements. `}</BackgroundImage4>
        <BackgroundImage4 additionalClassNames="top-[1028px] w-[750px]">{`24/7 support for the client and the helper. `}</BackgroundImage4>
        <div className="absolute flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] left-[69px] text-[#184a2e] text-[26px] top-[1219.5px] tracking-[-0.26px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.5]">Selection and processing of a live-in housekeeper or nanny in Dubai: Tadbeer visa, medical tests, Emirates ID, insurance, and WPS payroll setup. The helper lives at the client’s home and works exclusively for their family. No upfront payment, no deposit, free replacements.</p>
        </div>
      </div>
      <div className="absolute bg-[#fafafa] border border-[#bdbdbd] border-solid h-[1020px] left-[calc(50%+0.5px)] overflow-clip rounded-[20px] top-[2356px] translate-x-[-50%] w-[1689px]" data-name="Visa_PKG">
        <div className="absolute flex flex-col font-['Raleway:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[88px] text-[#1d1e1d] text-[32px] top-[638px] tracking-[-0.96px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.2]">Included in the package:</p>
        </div>
        <div className="absolute content-stretch flex gap-px items-center left-[88px] top-[690px]">
          <div className="content-stretch flex flex-col gap-[20px] h-[154px] items-start relative shrink-0 w-[647px]" data-name="Whats_included">
            <BackgroundImage3>{`Emirates ID + medical tests `}</BackgroundImage3>
            <BackgroundImage3 additionalClassNames="w-full">{`Health insurance (1 year) `}</BackgroundImage3>
            <BackgroundImage3 additionalClassNames="w-[750px]">{`WPS payroll setup + ATM salary card `}</BackgroundImage3>
          </div>
          <div className="content-stretch flex flex-col gap-[20px] h-[154px] items-start relative shrink-0 w-[777px]" data-name="Whats_included">
            <BackgroundImage3>{`PRO services (full government paperwork handling) `}</BackgroundImage3>
            <BackgroundImage3 additionalClassNames="w-full">{`End-of-service dues processing `}</BackgroundImage3>
            <BackgroundImage3 additionalClassNames="w-[750px]">{`Visa status notifications + 24/7 support `}</BackgroundImage3>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[calc(50%+0.5px)] top-[54px] translate-x-[-50%] w-[1060px]" data-name="Monthly PKG">
          <div className="flex flex-col font-['Cormorant_Garamond:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#184a2e] text-[60px] tracking-[-1.8px] w-full">
            <p className="leading-[1.2]">2-Year Helper Visa Package (One-time payment)</p>
          </div>
        </div>
        <div className="absolute bg-white left-[153px] rounded-[23.986px] top-[203px] w-[654.811px]">
          <div className="gap-[35.9786491394043px] grid grid-cols-[fit-content(100%)_minmax(0px,_1fr)] grid-rows-[repeat(4,_fit-content(100%))] overflow-clip p-[35.979px] relative rounded-[inherit] w-full">
            <BackgroundImageAndText3 text="Option 1" additionalClassNames="[grid-area:1_/_1] relative shrink-0" />
            <div className="[grid-area:2_/_1] content-stretch flex items-center justify-center relative shrink-0">
              <div className="flex flex-col font-['Inter:Extra_Bold',sans-serif] font-extrabold justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[0px] text-nowrap tracking-[-2.0148px]">
                <p className="leading-[1.2]">
                  <span className="text-[#184a2e] text-[68px]">AED 8,500</span>
                  <span className="text-[67.16px]"> </span>
                  <span className="font-['Inter:Medium',sans-serif] font-medium not-italic text-[#184a2e] text-[28.783px]">+ AED 150/month</span>
                </p>
              </div>
            </div>
            <BackgroundImage1 additionalClassNames="[grid-area:3_/_1] relative shrink-0" />
            <BackgroundImageAndText5 text="Standar payment plan with monthly installments." additionalClassNames="[grid-area:4_/_1] relative shrink-0" />
          </div>
          <div aria-hidden="true" className="absolute border-[#bdbdbd] border-[1.199px] border-solid inset-0 pointer-events-none rounded-[23.986px]" />
        </div>
        <div className="absolute contents left-[863px] top-[184px]">
          <div className="absolute contents left-[864px] top-[185px]">
            <div className="absolute bg-[#184a2e] h-[35.979px] left-[1291px] rounded-[17.989px] top-[185px] w-[173.897px]" />
            <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] left-[1320px] not-italic text-[24px] text-nowrap text-white top-[203.5px] tracking-[-0.72px] translate-y-[-50%]">
              <p className="leading-[1.2]">Best Value</p>
            </div>
            <div className="absolute bg-white h-[337px] left-[864px] rounded-[23.986px] top-[204px] w-[654.811px]">
              <div className="overflow-clip relative rounded-[inherit] size-full">
                <div className="absolute content-stretch flex flex-col h-[35.979px] items-start left-[468.92px] px-[20.388px] py-0 top-0 w-[185.89px]">
                  <div className="absolute h-[35.979px] left-0 top-0 w-[185.89px]" />
                </div>
                <BackgroundImageAndText3 text="Option 2" additionalClassNames="absolute left-[35.98px] top-[35.98px]" />
                <div className="absolute content-stretch flex h-[71px] items-center justify-center left-[36px] top-[86px]">
                  <div className="flex flex-col font-['Inter:Extra_Bold',sans-serif] font-extrabold justify-center leading-[0] not-italic relative shrink-0 text-[#184a2e] text-[68px] text-nowrap tracking-[-2.04px]">
                    <p className="leading-[1.2]">AED 10,900</p>
                  </div>
                </div>
                <BackgroundImage1 additionalClassNames="absolute left-[35.98px] top-[233.86px]" />
                <BackgroundImageAndText5 text="Pay upfront and save AED 1,200" additionalClassNames="absolute left-[35.98px] top-[269.84px]" />
                <div className="absolute flex flex-col font-['Inter:Extra_Bold',sans-serif] font-extrabold justify-center leading-[0] left-[78px] not-italic text-[67.16px] text-black text-nowrap top-[201.5px] tracking-[-2.0148px] translate-y-[-50%]">
                  <p className="leading-[1.2]"> </p>
                </div>
                <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] left-[36px] not-italic text-[#184a2e] text-[20px] text-nowrap top-[193px] tracking-[-0.6px] translate-y-[-50%]">
                  <p className="leading-[1.2]">{`No monthly payments (Save AED 1,200) `}</p>
                </div>
              </div>
              <div aria-hidden="true" className="absolute border-[#184a2e] border-[7.196px] border-solid inset-[-3.598px] pointer-events-none rounded-[27.584px]" />
            </div>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Raleway:Regular',sans-serif] font-normal justify-center leading-[0] left-[69px] text-[#184a2e] text-[26px] top-[925px] tracking-[-0.26px] translate-y-[-50%] w-[1549px]">
          <p className="leading-[1.5]">{`We arrange a 2-year Tadbeer visa for a housekeeper or nanny. Complete handling of all steps — from medical tests and Emirates ID to WPS payroll and PRO services. The client doesn’t deal with paperwork. `}</p>
        </div>
      </div>
      <div className="absolute contents left-1/2 top-[140px] translate-x-[-50%]">
        <div className="absolute bottom-[79.47%] left-1/2 top-[3.12%] translate-x-[-50%] w-[1920px]" data-name="image">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 overflow-hidden">
              <img alt="" className="absolute h-[138.11%] left-0 max-w-none top-[-13.89%] w-full" src={imgImage} />
            </div>
            <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.3) 100%), linear-gradient(rgba(24, 74, 46, 0) 0%, rgba(24, 74, 46, 0.4) 100%)" }} />
          </div>
        </div>
        <div className="absolute h-[1362px] left-0 top-[586px] w-[1920px]" data-name="image 48" />
        <BackgroundImage text="Let us help you" text1="with your needs" text2="From finding the right helper to handling documentation and training — choose the service that suits your current need." additionalClassNames="top-[399px]" />
        <div className="absolute contents left-[calc(58.33%+94px)] top-[345px]">
          <BackgroundImageAndText4 text="Book a Helper" additionalClassNames="left-[calc(58.33%+94px)] top-[345px]" />
          <BackgroundImageAndText4 text="Apply for Visa" additionalClassNames="left-[calc(66.67%+82px)] top-[483px]" />
          <BackgroundImageAndText4 text="Train Your Staff" additionalClassNames="left-[calc(58.33%+94px)] top-[630px]" />
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex gap-[80px] items-center left-0 pl-[100px] pr-[20px] py-[16px] top-0 w-[1920px]" data-name="Header">
        <div className="h-[80px] overflow-clip relative shrink-0 w-[102px]" data-name="Logo (Duo) 1">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 102 80.0021">
            <g id="Layer 1">
              <path d={svgPaths.p3a588680} fill="url(#paint0_linear_1_454)" id="Vector" />
              <path d={svgPaths.p1e3f2d00} fill="url(#paint1_linear_1_454)" id="Vector_2" />
              <g id="Group">
                <path d={svgPaths.p1aa4b100} fill="var(--fill-0, #173F36)" id="Vector_3" />
                <path d={svgPaths.p29308a80} fill="var(--fill-0, #173F36)" id="Vector_4" />
                <path d={svgPaths.p3fd000c0} fill="var(--fill-0, #173F36)" id="Vector_5" />
                <path d={svgPaths.p22231280} fill="var(--fill-0, #173F36)" id="Vector_6" />
                <path d={svgPaths.p8eef400} fill="var(--fill-0, #173F36)" id="Vector_7" />
              </g>
              <path d={svgPaths.p3e552100} fill="var(--fill-0, #173F36)" id="Text" />
              <path d={svgPaths.p15541100} fill="url(#paint2_linear_1_454)" id="Vector_8" />
            </g>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_454" x1="87.0015" x2="102" y1="78.1421" y2="78.1421">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_454" x1="0" x2="14.9985" y1="0.00109331" y2="0.00109331">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_454" x1="16.4313" x2="85.5687" y1="78.0237" y2="78.0237">
                <stop stopColor="#5B2E00" />
                <stop offset="0.5" stopColor="#F2BC48" />
                <stop offset="1" stopColor="#5B2E00" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="content-stretch flex gap-[48px] h-[80px] items-center justify-end relative rounded-[28px] shrink-0">
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">HOME</p>
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">Housemaids</p>
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">Visa</p>
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">Affiliates</p>
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">About us</p>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0">
            <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[73px] relative shrink-0 text-[#1d1e1d] text-[20px] text-nowrap uppercase">English</p>
            <div className="h-[5px] relative shrink-0 w-[10px]">
              <div className="absolute inset-[-14.14%_-7.07%_-28.28%_-7.07%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.4142 7.12132">
                  <path d={svgPaths.p7dd9940} id="Vector 54" stroke="var(--stroke-0, #1D1E1D)" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
            <div className="relative shrink-0 size-[66px]">
              <img alt="" className="block max-w-none size-full" height="66" src={imgEllipse26} width="66" />
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
            <div className="bg-[rgba(76,175,80,0.05)] content-stretch flex gap-[10px] h-[66px] items-center justify-center px-[17px] py-[10px] relative rounded-[39.948px] shrink-0">
              <div className="relative shrink-0 size-[44px]" data-name="ic:outline-whatsapp">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                  <g id="ic:outline-whatsapp">
                    <path d={svgPaths.p191b1980} fill="var(--fill-0, #4CAF50)" id="Vector" />
                  </g>
                </svg>
              </div>
              <p className="font-['Raleway:SemiBold',sans-serif] font-semibold leading-[24px] relative shrink-0 text-[#4caf50] text-[16px] text-nowrap">Write us</p>
            </div>
            <div className="bg-[rgba(24,74,46,0.05)] content-stretch flex gap-[8px] items-center pl-[10px] pr-[20px] py-[10px] relative rounded-[1000px] shrink-0">
              <div className="content-stretch flex items-center p-[11px] relative rounded-[23px] shrink-0 size-[46px]">
                <div aria-hidden="true" className="absolute border-2 border-[#184a2e] border-solid inset-0 pointer-events-none rounded-[23px]" />
                <div className="relative shrink-0 size-[22px]" data-name="flowbite:phone-outline">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                    <g id="flowbite:phone-outline">
                      <path d={svgPaths.p3d9aac80} fill="var(--fill-0, #184A2E)" id="Vector" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="content-stretch flex flex-col font-normal items-center leading-[24px] relative shrink-0 text-[#1d1e1d] w-[161px]">
                <p className="font-['Inter:Regular',sans-serif] not-italic relative shrink-0 text-[14px] w-full">Call</p>
                <p className="font-['Raleway:Regular',sans-serif] relative shrink-0 text-[20px] w-full">+971 (4) 549 7300</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[#184a2e] content-stretch flex items-center justify-center px-[20px] py-[10px] right-[57px] rounded-[20px] top-[calc(50%-0.5px)] translate-y-[-50%]">
          <p className="font-['Raleway:Medium',sans-serif] font-medium leading-[1.2] relative shrink-0 text-[16px] text-nowrap text-white uppercase">App coming soon</p>
        </div>
      </div>
    </div>
  );
}