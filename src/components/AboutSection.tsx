import React from "react";
import { Sparkles, BookCheck, Compass, HeartHandshake, ShieldCheck, Target, CheckCircle2, Youtube, FlaskConical, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_WHATSAPP_NUMBER } from "../data/mockData";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: "AI Sakha — All-in-One UG Companion",
      description: "Answers all types of undergraduate doubts: semester derivations, B.Sc numericals, code debugging, roadmaps, lab viva, and mental wellbeing support."
    },
    {
      icon: FlaskConical,
      title: "Virtual Labs for All B.Sc Streams",
      description: "Interactive virtual experiments designed so any B.Sc student (Physics, Chemistry, Maths, Botany, Zoology, CS/Electronics) can practice before real labs."
    },
    {
      icon: Youtube,
      title: "Course 1: Free in YouTube",
      description: "Complete 100% free undergraduate video courses on YouTube (@STUDYCRACKEROFFICIAL) covering Core Sciences, Maths, and Computer Science."
    },
    {
      icon: MessageCircle,
      title: "Course 2: For Course Purchase (Contact Us)",
      description: "Live interactive cohort & mentorship batch. For course purchase and admission details, contact us directly on WhatsApp (+91 88954 91730)."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#0B1329] border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800/80">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Who We Are & What Drives Us</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-academic text-[#0B1B3D] dark:text-slate-100 tracking-tight">
              About Study Cracker
            </h2>

            {/* Exact Required Mission Statement */}
            <blockquote className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-serif-body italic bg-blue-50/60 dark:bg-slate-900/80 p-5 rounded-2xl border-l-4 border-[#0066FF] shadow-xs">
              "Our mission is to create the future of education by bringing together AI-powered learning, intelligent study assistance, academic management, career development, and a supportive student community into one unified platform. We are committed to making learning more personalized, accessible, and inspiring, enabling every student to reach their full potential and succeed in an ever-changing world."
            </blockquote>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              At <strong>Study Cracker</strong>, we believe in trust, not in empty words. Built exclusively for <strong>undergraduate (UG) students</strong>, we bridge the gap between heavy university syllabi and conceptual mastery. Whether you are in <strong>B.Sc (Physics, Chemistry, Maths, Botany, Zoology, CS)</strong>, <strong>B.Tech</strong>, or <strong>BCA</strong>, we provide verified study materials, simulated lab practicals, and 24/7 AI Sakha guidance.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
                <span>Strictly for UG Students</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
                <span>Course 1: Free on YouTube</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
                <span>Course 2: Purchase (Contact Us)</span>
              </div>
            </div>
          </div>

          {/* 4 Pillars Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#0066FF]/40 dark:hover:border-blue-500/40 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-100/80 dark:bg-blue-950 text-[#0066FF] dark:text-blue-400 flex items-center justify-center mb-3 group-hover:bg-[#0066FF] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
