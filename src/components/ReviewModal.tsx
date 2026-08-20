import React, { useState } from "react";
import { X, Star, Sparkles, CheckCircle2, Heart } from "lucide-react";
import confetti from "canvas-confetti";
import { StudentReview } from "../types";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: StudentReview) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, onSubmitReview }) => {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState<string>("");
  const [college, setCollege] = useState<string>("");
  const [stream, setStream] = useState<string>("B.Sc (All Streams)");
  const [year, setYear] = useState<string>("2nd Year UG");
  const [category, setCategory] = useState<"Study Notes" | "AI Sakha" | "Virtual Lab" | "Mentorship" | "General">("AI Sakha");
  const [comment, setComment] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: StudentReview = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      college: college.trim() || "Undergraduate College / University",
      stream,
      year,
      rating,
      date: "Just now",
      category,
      comment: comment.trim(),
      verifiedStudent: true,
    };

    onSubmitReview(newReview);

    // Trigger celebration confetti with new brand colors
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0066FF", "#FF7A00", "#0B1B3D", "#10B981"],
      });
    } catch {
      // ignore in test
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
          id="btn-close-review-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold font-academic text-slate-900 dark:text-slate-100">Thank You, {name}!</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
              Your verified review has been published to the Study Cracker student testimonial board.
            </p>
            <p className="text-xs font-script font-bold text-[#FF7A00] pt-2">
              "We Believe in trust. Not in Words...!!!"
            </p>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900/50">
                Review & Rate Us
              </span>
              <h3 className="text-2xl font-bold font-academic text-slate-900 dark:text-slate-100 mt-2">
                Share Your Study Cracker Experience
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Help other undergraduate students discover trusted study materials, virtual labs & AI Sakha.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Star Selector */}
              <div className="flex flex-col items-center justify-center p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Overall Rating</span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFilled = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                        id={`star-rate-${star}`}
                      >
                        <Star
                          className={`w-7 h-7 ${
                            isFilled ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-bold text-[#0066FF] dark:text-blue-400 mt-1">
                  {rating === 5 ? "⭐⭐⭐⭐⭐ Outstanding (5/5)" : rating === 4 ? "⭐⭐⭐⭐ Great Experience (4/5)" : `${rating}/5 Stars`}
                </span>
              </div>

              {/* Student Details */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">College / Univ</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. Delhi University / NIT"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Stream / Field</label>
                  <select
                    value={stream}
                    onChange={(e) => setStream(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                  >
                    <option>B.Sc Physics</option>
                    <option>B.Sc Chemistry</option>
                    <option>B.Sc Mathematics</option>
                    <option>B.Sc Botany / Zoology</option>
                    <option>B.Sc CS / BCA / IT</option>
                    <option>B.Tech (All Branches)</option>
                    <option>Other UG Degree</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Feedback Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                  >
                    <option value="AI Sakha">AI Sakha</option>
                    <option value="Virtual Lab">Virtual Lab</option>
                    <option value="Study Notes">Study Notes & PYQs</option>
                    <option value="Mentorship">Mentorship & Batches</option>
                    <option value="General">General Platform</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Review Message *</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share how Study Cracker helped you in your undergraduate semester exams or lab practicals..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-[#0066FF] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-submit-review"
              >
                <Heart className="w-4 h-4 text-rose-300" />
                <span>Submit Student Review</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
