import React from "react";
import { Calendar, ChevronDown, Bookmark } from "lucide-react";
import avatarImg from "@/assets/bfbf0c9b613d3c43a07a4e714485a38866cca9b4.png";

interface Profile {
  id: number;
  name: string;
  age: number;
  description: string;
}

const profiles: Profile[] = [
  {
    id: 1,
    name: "Odette Dagundon",
    age: 47,
    description: "She has a total of six years of experience as an all-around nanny in Saudi Arabia, where she was responsible for the daily care and supervision of toddlers and preschool-aged children. Her duties included assisting with feeding, bathing, and dressing, while maintaining a safe, clean, and nurturing environment for the children. She also organized age-appropriate activities to support their growth and development, such as storytelling, creative play, and...",
  },
  {
    id: 2,
    name: "Rocklyn Murao",
    age: 37,
    description: "She has two years of experience caring for newborns, infants, toddlers, preschoolers, and grade-school children. She can prepare toddler lunchboxes, perform basic cooking, and follow instructions with ease. Her hobbies include reading books, listening to music, and playing badminton. She genuinely enjoys being around children and is a mother of one, which adds to her natural understanding and compassion in childcare. She is trustworthy...",
  }
];

export function NannySearchShowcase() {
  return (
    <div className="w-full max-w-[1200px] bg-white rounded-[32px] overflow-hidden shadow-[0px_4px_40px_rgba(0,0,0,0.06)] flex flex-col md:flex-row border border-[#bdbdbd]/30">
      {/* Left Sidebar Filters */}
      <aside className="w-full md:w-[320px] p-10 border-r border-[#bdbdbd]/20 flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Start date</label>
          <div className="relative">
            <input
              type="text"
              defaultValue="Choose a date"
              className="w-full h-[58px] px-5 rounded-xl border border-[#bdbdbd] bg-white font-['Raleway'] text-[#bdbdbd] outline-none"
            />
            <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1d1e1d]" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Religion</label>
          <div className="relative">
            <select className="w-full h-[58px] px-5 rounded-xl border border-[#bdbdbd] bg-white font-['Raleway'] text-[#bdbdbd] outline-none appearance-none">
              <option>Choose...</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#1d1e1d]" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Personality</label>
          <div className="relative">
            <select className="w-full h-[58px] px-5 rounded-xl border border-[#bdbdbd] bg-white font-['Raleway'] text-[#bdbdbd] outline-none appearance-none">
              <option>Choose...</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#1d1e1d]" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Total experience</label>
          <div className="relative">
            <select className="w-full h-[58px] px-5 rounded-xl border border-[#bdbdbd] bg-white font-['Raleway'] text-[#bdbdbd] outline-none appearance-none">
              <option>Choose...</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#1d1e1d]" />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Martial status</label>
          <div className="relative">
            <select className="w-full h-[58px] px-5 rounded-xl border border-[#bdbdbd] bg-white font-['Raleway'] text-[#bdbdbd] outline-none appearance-none">
              <option>Choose...</option>
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#1d1e1d]" />
          </div>
        </div>

        <div className="mt-2">
          <label className="font-['Raleway'] font-bold text-[18px] text-[#1d1e1d]">Age</label>
        </div>
      </aside>

      {/* Main Content: Profile List */}
      <main className="flex-1 bg-[#f9f9f9] p-8 flex flex-col gap-8">
        {profiles.map((profile) => (
          <div key={profile.id} className="bg-white rounded-2xl p-6 border border-[#bdbdbd]/10 flex flex-col lg:flex-row gap-8 shadow-sm hover:shadow-md transition-shadow">
            {/* Image Container */}
            <div className="w-full lg:w-[220px] h-[220px] shrink-0 rounded-2xl overflow-hidden bg-[#f0f0f0] relative">
              <img
                src={avatarImg}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              {/* Mock Play Button for Video Profiles (seen in image) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="font-['Raleway'] font-bold text-[32px] text-[#184a2e] leading-tight mb-1">
                  {profile.name}
                </h3>
                <p className="font-['Raleway'] font-medium text-[16px] text-[#f2bc48] mb-4">
                  Age: {profile.age} yrs
                </p>
                <p className="font-['Raleway'] text-[16px] text-[#1d1e1d]/70 leading-[1.6] line-clamp-4">
                  {profile.description}
                </p>
              </div>

              <div className="flex items-center justify-end gap-4 mt-6">
                <button className="w-[58px] h-[58px] flex items-center justify-center rounded-xl border border-[#bdbdbd] hover:bg-gray-50 transition-colors">
                  <Bookmark className="w-6 h-6 text-[#f2bc48]" />
                </button>
                <button className="h-[58px] px-12 bg-[#184a2e] text-white font-['Raleway'] font-bold text-[18px] rounded-xl hover:bg-[#133a24] transition-colors uppercase tracking-wider">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}