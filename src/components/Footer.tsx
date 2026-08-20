import React from "react";
import { Youtube, MessageCircle, Mail, Phone, Heart, ShieldCheck, Star, Sparkles, BookOpen, FlaskConical } from "lucide-react";
import { Logo } from "./Logo";
import { OFFICIAL_WHATSAPP_NUMBER, OFFICIAL_WHATSAPP_PHONE, OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_EMAIL } from "../data/mockData";

interface FooterProps {
  onOpenVirtualLab: () => void;
  onOpenReviewModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVirtualLab, onOpenReviewModal }) => {
  return (
    <footer className="bg-[#0B1B3D] dark:bg-[#070E1E] text-white border-t border-blue-900/60 dark:border-slate-800 pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800 dark:border-slate-800/80">
          {/* Col 1: Brand & Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center">
              <Logo size="md" showTagline={false} variant="dark" />
            </div>

            {/* Tagline in Script Style */}
            <p className="text-xl font-script font-bold text-[#FF7A00] tracking-wide">
              "We Believe in trust. Not in Words...!!!"
            </p>

            <p className="text-xs text-slate-300 max-w-sm leading-relaxed">
              Study Cracker is the dedicated academic, virtual lab, and AI guidance ecosystem designed exclusively for undergraduate (UG) students.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={OFFICIAL_YOUTUBE_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white border border-red-500/30 transition-all flex items-center gap-1.5 font-bold"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>YouTube @STUDYCRACKEROFFICIAL</span>
              </a>

              <a
                href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20am%20a%20UG%20student%20inquiring%20about%20UG%20Batches!`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white border border-emerald-500/30 transition-all flex items-center gap-1.5 font-bold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp ({OFFICIAL_WHATSAPP_PHONE})</span>
              </a>
            </div>
          </div>

          {/* Col 2: Academic Resources */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
              UG Academic Resources
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#study-material" className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  <span>Syllabus Notes & Formula Sheets</span>
                </a>
              </li>
              <li>
                <a href="#study-material" className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                  <span>University Solved PYQs</span>
                </a>
              </li>
              <li>
                <a href="#study-material" className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <Youtube className="w-3.5 h-3.5 text-red-500" />
                  <span>Course 1: Free in YouTube</span>
                </a>
              </li>
              <li>
                <a href="#study-material" className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Course 2: Purchase (Contact Us)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Interactive Tools & Reviews */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">
              Interactive Tools & Ratings
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#ai-sakha" className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>AI Sakha (Doubts, Roadmaps & Wellbeing)</span>
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenVirtualLab}
                  className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-[#00C0FF]" />
                  <span>Virtual Lab for all B.Sc Streams</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenReviewModal}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Rate Study Cracker & Leave a Review</span>
                </button>
              </li>
              <li>
                <a href={`mailto:${OFFICIAL_EMAIL}`} className="hover:text-[#00C0FF] transition-colors flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Motto Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>© {new Date().getFullYear()} Study Cracker. All rights reserved. Exclusively for Undergraduate Students.</span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <span className="text-white font-bold">LEARN</span>
            <span className="text-[#0066FF]">•</span>
            <span className="text-white font-bold">PRACTICE</span>
            <span className="text-[#FF7A00]">•</span>
            <span className="text-white font-bold">SUCCEED</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
