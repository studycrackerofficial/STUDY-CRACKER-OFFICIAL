import React from "react";
import { Star, ShieldCheck, CheckCircle2, MessageSquarePlus, Sparkles } from "lucide-react";
import { SAMPLE_REVIEWS } from "../data/mockData";
import { StudentReview } from "../types";

interface TestimonialsSectionProps {
  onOpenReviewModal: () => void;
  customReviews: StudentReview[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenReviewModal,
  customReviews,
}) => {
  const allReviews = [...customReviews, ...SAMPLE_REVIEWS];

  return (
    <section className="py-20 bg-[#F8FAFC] dark:bg-[#070D1A] border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800/80 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Student Trust & Reviews</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-academic text-[#0B1B3D] dark:text-slate-100 tracking-tight">
              Loved by Undergraduate Students
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Verified experiences from B.Sc and engineering students across universities.
            </p>
          </div>

          <button
            onClick={onOpenReviewModal}
            className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            id="btn-leave-review-section"
          >
            <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
            <span>Rate & Write a Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#0066FF]/40 dark:hover:border-blue-500/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900/50">
                    {rev.category}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed mb-4">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{rev.name}</h4>
                  {rev.verifiedStudent && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified UG</span>
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{rev.college}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">{rev.stream} • {rev.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
