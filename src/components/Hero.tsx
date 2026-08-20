import React, { useState } from "react";
import { Sparkles, BookOpen, FlaskConical, Search, ArrowRight, ShieldCheck, Youtube, MessageCircle, Star, CheckCircle2 } from "lucide-react";
import { Logo } from "./Logo";
import { OFFICIAL_WHATSAPP_NUMBER, OFFICIAL_YOUTUBE_CHANNEL } from "../data/mockData";

interface HeroProps {
  onOpenSearch: () => void;
  onOpenVirtualLab: () => void;
  onQuickSearch: (term: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSearch, onOpenVirtualLab, onQuickSearch }) => {
  const [searchInput, setSearchInput] = useState<string>("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onQuickSearch(searchInput);
    } else {
      onOpenSearch();
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F7FF] via-white to-white dark:from-[#0B1329] dark:via-[#080E1E] dark:to-[#080E1E] pt-10 pb-16 lg:pt-14 lg:pb-22 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      {/* Abstract Background Grid & Glows */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.08] bg-[radial-gradient(#0066FF_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Electric Blue & Orange Brand Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-[#0066FF]/10 dark:bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[380px] h-[380px] bg-[#FF7A00]/10 dark:bg-[#FF7A00]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Banner Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 text-[#0066FF] dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 shadow-2xs animate-float">
            <ShieldCheck className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
            <span className="font-bold text-[#0B1B3D] dark:text-slate-200">Exclusively for Undergraduate (UG) Students</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00]" />
            <span className="text-[#FF7A00] font-black">All Streams & B.Sc</span>
          </div>

          {/* Large Center Emblem & Brand Name */}
          <div className="flex flex-col items-center justify-center mb-2">
            <div className="flex items-center justify-center mb-3">
              <Logo size="xl" showTagline={false} showSubtitle={false} />
            </div>

            {/* Tagline in Stylized Script font */}
            <p className="text-2xl sm:text-3xl lg:text-4xl font-script font-bold text-[#FF7A00] tracking-wide transform -rotate-1 drop-shadow-2xs">
              "We Believe in trust. Not in Words...!!!"
            </p>

            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs sm:text-sm font-black tracking-widest uppercase text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-900/80 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800">
                LEARN <span className="text-[#0066FF] dark:text-blue-400">•</span> PRACTICE <span className="text-[#FF7A00]">•</span> SUCCEED
              </span>
            </div>
          </div>

          {/* Subtitle description */}
          <p className="mt-5 text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Your all-in-one undergraduate academic platform: 
            <strong className="text-[#0B1B3D] dark:text-white font-bold"> Syllabus Notes & University PYQs</strong>, 
            <strong className="text-[#0066FF] dark:text-blue-400 font-bold"> AI Sakha </strong> (24/7 all-round problem solver for doubts, roadmaps, lab viva & mental peace), 
            interactive <strong className="text-[#0066FF] dark:text-blue-400 font-bold"> Virtual Labs for all B.Sc streams</strong>, 
            <strong className="text-red-600 dark:text-red-400 font-bold"> Free Courses in YouTube</strong>, and 
            <strong className="text-emerald-700 dark:text-emerald-400 font-bold"> for Course Purchase Contact Us directly</strong>.
          </p>

          {/* Quick Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center shadow-lg rounded-2xl bg-white dark:bg-slate-900/90 border-2 border-slate-200 dark:border-slate-700 focus-within:border-[#0066FF] dark:focus-within:border-blue-500 transition-all p-1.5">
              <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 ml-3.5" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search UG notes, PYQ topics, B.Sc labs (e.g., 'Calculus', 'Titration', 'DSA')..."
                className="w-full px-3 py-2.5 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 bg-transparent focus:outline-none"
                id="hero-search-input"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-bold rounded-xl transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
                id="btn-hero-search-submit"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Popular Searches:</span>
              {["DSA Trees & Graphs", "B.Sc Maths Calculus", "Prism Refraction Lab", "Titration pH Curve", "K-Map Simplification", "Newton-Raphson"].map((tag, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onQuickSearch(tag)}
                  className="bg-slate-100 dark:bg-slate-800/80 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-slate-700 dark:text-slate-300 hover:text-[#0066FF] dark:hover:text-blue-400 px-2.5 py-1 rounded-md transition-colors border border-slate-200/60 dark:border-slate-700"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Main Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#study-material"
              className="px-6 py-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 group"
              id="btn-hero-notes"
            >
              <BookOpen className="w-4 h-4 text-white" />
              <span>UG Notes & PYQs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#ai-sakha"
              className="px-6 py-3.5 bg-white dark:bg-slate-900 hover:bg-blue-50 dark:hover:bg-slate-800 text-[#0066FF] dark:text-blue-400 font-bold text-sm sm:text-base rounded-xl border-2 border-[#0066FF] transition-all flex items-center gap-2 shadow-xs"
              id="btn-hero-sakha"
            >
              <Sparkles className="w-4 h-4 text-[#FF7A00]" />
              <span>Ask AI Sakha (All Problems)</span>
            </a>

            <button
              onClick={onOpenVirtualLab}
              className="px-6 py-3.5 bg-[#0B1B3D] dark:bg-slate-800 hover:bg-[#132A5C] dark:hover:bg-slate-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer border border-slate-700/50"
              id="btn-hero-virtuallab"
            >
              <FlaskConical className="w-4 h-4 text-[#00C0FF]" />
              <span>Launch B.Sc Virtual Lab</span>
            </button>

            <a
              href={OFFICIAL_YOUTUBE_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center gap-2"
              id="btn-hero-youtube"
            >
              <Youtube className="w-4 h-4" />
              <span>Free Course in YouTube</span>
            </a>
          </div>

          {/* Quick Stats / Highlights Bar */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs backdrop-blur-xs">
            <div className="text-center p-2">
              <div className="text-xl sm:text-2xl font-black text-[#0B1B3D] dark:text-slate-100">100% Free</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">AI Sakha Doubt Solver</div>
            </div>
            <div className="text-center p-2">
              <div className="text-xl sm:text-2xl font-black text-[#0066FF] dark:text-blue-400">All B.Sc</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Interactive STEM Labs</div>
            </div>
            <div className="text-center p-2">
              <div className="text-xl sm:text-2xl font-black text-red-600 dark:text-red-400">Course 1</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Free on YouTube</div>
            </div>
            <div className="text-center p-2">
              <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">Course 2</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Purchase (Contact Us)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

