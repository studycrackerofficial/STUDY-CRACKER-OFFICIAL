import React, { useState } from "react";
import { Search, Menu, X, BookOpen, Sparkles, FlaskConical, Star, Youtube, MessageCircle, ShieldCheck, Sun, Moon } from "lucide-react";
import { Logo } from "./Logo";
import { OFFICIAL_WHATSAPP_NUMBER, OFFICIAL_YOUTUBE_CHANNEL } from "../data/mockData";

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenReviewModal: () => void;
  onOpenVirtualLab: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenReviewModal,
  onOpenVirtualLab,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Study Material & PYQs", href: "#study-material" },
    { name: "AI Sakha (All Doubts)", href: "#ai-sakha" },
    { name: "Virtual Lab (All B.Sc)", onClick: onOpenVirtualLab, isAction: true },
    { name: "2 Courses (Free & Purchase)", href: "#study-material" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0B1329]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-colors duration-300">
      {/* Top Notification Bar for 2 Course Offerings */}
      <div className="bg-[#0B1B3D] dark:bg-[#050A17] text-white text-[11px] sm:text-xs py-1.5 px-4 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-[#FF7A00] text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
              UG Exclusive
            </span>
            <span className="text-slate-200">
              Providing 2 Courses: Free in YouTube & for Course Purchase Contact Us
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={OFFICIAL_YOUTUBE_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF7A00] transition-colors flex items-center gap-1 font-medium"
            >
              <Youtube className="w-3.5 h-3.5 text-red-500" />
              <span>@STUDYCRACKEROFFICIAL</span>
            </a>
            <a
              href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20am%20a%20UG%20student%20inquiring%20about%20batch%20enrollment!`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1 font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Helpline</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Title with exact new branding */}
          <a href="#" className="group" id="brand-logo-link">
            <Logo size="md" showTagline={true} variant={isDarkMode ? "dark" : "light"} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {navLinks.map((link, idx) => (
              link.isAction ? (
                <button
                  key={idx}
                  onClick={link.onClick}
                  className="text-xs font-bold text-[#0066FF] dark:text-blue-400 hover:text-[#0052CC] dark:hover:text-blue-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-all border border-blue-200/80 dark:border-blue-800 cursor-pointer shadow-2xs"
                  id="nav-virtual-lab-btn"
                >
                  <FlaskConical className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
                  <span>{link.name}</span>
                </button>
              ) : (
                <a
                  key={idx}
                  href={link.href}
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0066FF] dark:hover:text-blue-400 transition-colors relative py-1 hover:font-bold"
                  id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                >
                  {link.name}
                </a>
              )
            ))}
          </nav>

          {/* Right Action Icons (Dark Mode Toggle, Search, Rate Us, Mobile Toggle) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Dark Mode Toggle Button */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs group"
              title={isDarkMode ? "Switch to Light Mode (Day Study)" : "Switch to Night Mode (Reduce eye strain for late night study)"}
              id="btn-nav-dark-mode-toggle"
              aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
                  <span className="hidden sm:inline text-xs font-bold text-amber-300">Day Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600 group-hover:-rotate-12 transition-transform duration-300" />
                  <span className="hidden sm:inline text-xs font-bold text-slate-700">Night Mode</span>
                </>
              )}
            </button>

            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0066FF] dark:hover:text-blue-400 text-xs font-medium border border-slate-200 dark:border-slate-700 transition-all cursor-pointer group"
              title="Search syllabus, notes, PYQs, and courses"
              id="btn-header-search"
            >
              <Search className="w-4 h-4 text-[#0066FF] dark:text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Search Notes & PYQs...</span>
              <kbd className="hidden md:inline text-[10px] bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400 font-mono">
                Ctrl+K
              </kbd>
            </button>

            {/* Review & Rate Us Top Action */}
            <button
              onClick={onOpenReviewModal}
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl shadow-xs transition-all hover:shadow cursor-pointer"
              id="btn-header-rate"
            >
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>Review & Rate</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
              title="Toggle Menu"
              id="btn-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1329] px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-lg">
          {/* Night Mode Mobile Quick Switch */}
          <div className="pb-2 mb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Late Night Study Mode</span>
            <button
              onClick={onToggleDarkMode}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-amber-300 flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
              <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </div>

          {navLinks.map((link, idx) => (
            link.isAction ? (
              <button
                key={idx}
                onClick={() => {
                  link.onClick?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-bold text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 flex items-center justify-between border border-blue-100 dark:border-blue-900/50"
              >
                <span>{link.name}</span>
                <FlaskConical className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
              </button>
            ) : (
              <a
                key={idx}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#0066FF] dark:hover:text-blue-400"
              >
                {link.name}
              </a>
            )
          ))}

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenReviewModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-3 rounded-lg text-xs font-bold text-white bg-[#0066FF] hover:bg-[#0052CC] flex items-center justify-center gap-2"
            >
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>Review & Rate Study Cracker</span>
            </button>
            <a
              href={OFFICIAL_YOUTUBE_CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-700 flex items-center justify-center gap-2"
            >
              <Youtube className="w-4 h-4" />
              <span>Watch 2 Free YouTube Courses</span>
            </a>
            <a
              href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20inquire%20about%20UG%20batch%20enrollment!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire for Batches on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

