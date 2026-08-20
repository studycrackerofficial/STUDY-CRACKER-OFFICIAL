import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { StudyMaterialSection } from "./components/StudyMaterialSection";
import { AISakhaSection } from "./components/AISakhaSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { VirtualLabModal } from "./components/VirtualLabModal";
import { SearchModal } from "./components/SearchModal";
import { ReviewModal } from "./components/ReviewModal";
import { StudentReview } from "./types";
import { MessageCircle, FlaskConical } from "lucide-react";
import { OFFICIAL_WHATSAPP_NUMBER } from "./data/mockData";

export function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("study_cracker_theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return false; // Default to clean Day Mode
    } catch {
      return false;
    }
  });

  const [isVirtualLabOpen, setIsVirtualLabOpen] = useState<boolean>(false);
  const [selectedLabId, setSelectedLabId] = useState<string>("lab-prism-optics");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState<string>("");
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [customReviews, setCustomReviews] = useState<StudentReview[]>([]);

  // Sync dark mode class to HTML element, body, and localStorage
  useEffect(() => {
    try {
      const root = document.documentElement;
      const body = document.body;
      if (isDarkMode) {
        root.classList.add("dark");
        body.classList.add("dark");
        localStorage.setItem("study_cracker_theme", "dark");
      } else {
        root.classList.remove("dark");
        body.classList.remove("dark");
        localStorage.setItem("study_cracker_theme", "light");
      }
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  // Load reviews from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("study_cracker_user_reviews");
      if (saved) {
        setCustomReviews(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };


  const handleAddReview = (newReview: StudentReview) => {
    const updated = [newReview, ...customReviews];
    setCustomReviews(updated);
    try {
      localStorage.setItem("study_cracker_user_reviews", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleOpenVirtualLab = (labId?: string) => {
    if (labId) setSelectedLabId(labId);
    setIsVirtualLabOpen(true);
  };

  const handleQuickSearch = (query: string) => {
    setSearchInitialQuery(query);
    setIsSearchModalOpen(true);
  };

  const handleOpenAISakha = () => {
    const el = document.getElementById("ai-sakha");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenAISakhaViva = (topic: string) => {
    setIsVirtualLabOpen(false);
    const el = document.getElementById("ai-sakha");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const queryArea = document.getElementById("textarea-sakha-query") as HTMLTextAreaElement | null;
      if (queryArea) {
        queryArea.value = `Explain the standard lab experiment setup, governing physical/chemical law, and top viva voce questions with model answers for: ${topic}`;
      }
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark bg-[#080E1E] text-slate-100" : "bg-white text-slate-800"} flex flex-col selection:bg-blue-500 selection:text-white transition-colors duration-300`}>
      {/* Top Main Navigation */}
      <Header
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
        onOpenVirtualLab={() => handleOpenVirtualLab()}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />


      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenSearch={() => setIsSearchModalOpen(true)}
          onOpenVirtualLab={() => handleOpenVirtualLab()}
          onQuickSearch={handleQuickSearch}
        />

        {/* 2. About Section */}
        <AboutSection />

        {/* 3. Study Material, PYQs & Courses (2 YouTube Free Masterclasses + WhatsApp Batches + Virtual Lab) */}
        <StudyMaterialSection
          onOpenVirtualLab={handleOpenVirtualLab}
          onOpenAISakha={handleOpenAISakha}
        />

        {/* 4. Unified AI Sakha Section (Solves All Types of Problems) */}
        <AISakhaSection />

        {/* 5. Student Testimonials & Ratings */}
        <TestimonialsSection
          onOpenReviewModal={() => setIsReviewModalOpen(true)}
          customReviews={customReviews}
        />

        {/* 6. Contact Us & WhatsApp Batch Admissions */}
        <ContactSection />
      </main>

      {/* 7. Footer */}
      <Footer
        onOpenVirtualLab={() => handleOpenVirtualLab()}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
      />

      {/* Floating Quick Action Widget for Instant WhatsApp & Virtual Lab */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => handleOpenVirtualLab()}
          className="w-12 h-12 rounded-full bg-[#0B1B3D] hover:bg-[#132A5C] text-[#00C0FF] shadow-xl border border-blue-800/60 flex items-center justify-center transition-all hover:scale-110 group cursor-pointer"
          title="Launch B.Sc Interactive Virtual Lab"
          id="floating-lab-btn"
        >
          <FlaskConical className="w-5 h-5" />
          <span className="sr-only">B.Sc Virtual Lab</span>
        </button>

        <a
          href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20am%20a%20UG%20student%20inquiring%20about%20UG%20Batches!`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl flex items-center justify-center transition-all hover:scale-110 group cursor-pointer"
          title="Direct WhatsApp Helpline: +91 88954 91730"
          id="floating-whatsapp-btn"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
          <span className="sr-only">WhatsApp</span>
        </a>
      </div>

      {/* Interactive Virtual Lab Modal */}
      <VirtualLabModal
        isOpen={isVirtualLabOpen}
        onClose={() => setIsVirtualLabOpen(false)}
        initialLabId={selectedLabId}
        onOpenAISakhaViva={handleOpenAISakhaViva}
      />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        initialQuery={searchInitialQuery}
        onOpenVirtualLab={handleOpenVirtualLab}
        onSelectNote={(noteTitle) => {
          const el = document.getElementById("study-material");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Review & Rating Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmitReview={handleAddReview}
      />
    </div>
  );
}
export default App;
