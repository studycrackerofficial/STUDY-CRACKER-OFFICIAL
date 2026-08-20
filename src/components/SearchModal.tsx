import React, { useState, useEffect } from "react";
import { Search, X, BookOpen, Award, GraduationCap, FlaskConical, ChevronRight, ArrowUpRight, Youtube, MessageCircle } from "lucide-react";
import { SAMPLE_NOTES, SAMPLE_PYQS, SAMPLE_COURSES, VIRTUAL_LABS, OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_WHATSAPP_NUMBER } from "../data/mockData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  onOpenVirtualLab: (labId?: string) => void;
  onSelectNote: (noteTitle: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = "",
  onOpenVirtualLab,
  onSelectNote,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>(initialQuery);

  useEffect(() => {
    if (initialQuery) {
      setSearchTerm(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanTerm = searchTerm.toLowerCase().trim();

  const matchedNotes = SAMPLE_NOTES.filter(
    (n) =>
      n.title.toLowerCase().includes(cleanTerm) ||
      n.subject.toLowerCase().includes(cleanTerm) ||
      n.tags.some((t) => t.toLowerCase().includes(cleanTerm)) ||
      n.keyTopics.some((kt) => kt.toLowerCase().includes(cleanTerm))
  );

  const matchedPyqs = SAMPLE_PYQS.filter(
    (p) =>
      p.question.toLowerCase().includes(cleanTerm) ||
      p.subject.toLowerCase().includes(cleanTerm) ||
      p.topic.toLowerCase().includes(cleanTerm)
  );

  const matchedCourses = SAMPLE_COURSES.filter(
    (c) =>
      c.title.toLowerCase().includes(cleanTerm) ||
      c.description.toLowerCase().includes(cleanTerm) ||
      c.stream.toLowerCase().includes(cleanTerm)
  );

  const matchedLabs = VIRTUAL_LABS.filter(
    (l) =>
      l.title.toLowerCase().includes(cleanTerm) ||
      l.description.toLowerCase().includes(cleanTerm) ||
      l.bscStream.toLowerCase().includes(cleanTerm) ||
      l.tags.some((t) => t.toLowerCase().includes(cleanTerm))
  );

  const totalResults = matchedNotes.length + matchedPyqs.length + matchedCourses.length + matchedLabs.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 pb-6 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/80 dark:bg-slate-950/80">
          <Search className="w-5 h-5 text-[#0066FF] dark:text-blue-400" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search syllabus notes, PYQ questions, B.Sc virtual labs, YouTube courses..."
            className="w-full text-base bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
            id="global-search-input-modal"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            title="Close (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {totalResults === 0 ? (
            <div className="py-12 text-center text-slate-400 dark:text-slate-500">
              <Search className="w-10 h-10 mx-auto mb-2 opacity-40 text-[#0066FF] dark:text-blue-400" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">No matching study material found</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Try searching for 'Prism', 'Calculus', 'DSA', 'Titration', 'Newton-Raphson', or 'Stomata'.
              </p>
            </div>
          ) : (
            <>
              {/* Virtual Labs Match */}
              {matchedLabs.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-[#0066FF] dark:text-blue-400" />
                    <span>Interactive B.Sc Virtual Labs ({matchedLabs.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {matchedLabs.map((lab) => (
                      <div
                        key={lab.id}
                        onClick={() => {
                          onClose();
                          onOpenVirtualLab(lab.id);
                        }}
                        className="p-3 rounded-xl bg-slate-900 dark:bg-slate-950 text-white hover:bg-slate-800 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800 transition-colors cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold bg-[#00C0FF]/20 text-[#00C0FF] px-2 py-0.5 rounded">
                              {lab.bscStream}
                            </span>
                            <h5 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00C0FF] transition-colors">
                              {lab.title}
                            </h5>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-1 line-clamp-1">
                            {lab.objective}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#00C0FF] transition-transform group-hover:translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Study Notes Match */}
              {matchedNotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#0066FF] dark:text-blue-400" />
                    <span>Study Notes & Formula Sheets ({matchedNotes.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {matchedNotes.map((note) => (
                      <div
                        key={note.id}
                        onClick={() => {
                          onClose();
                          onSelectNote(note.title);
                        }}
                        className="p-3 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 hover:border-[#0066FF] dark:hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                              {note.subject} • Sem {note.semester}
                            </span>
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066FF] dark:group-hover:text-blue-400 transition-colors">
                              {note.title}
                            </h5>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                            {note.summary}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066FF] dark:group-hover:text-blue-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Solved PYQs Match */}
              {matchedPyqs.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>University Solved PYQs ({matchedPyqs.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {matchedPyqs.map((pyq) => (
                      <div
                        key={pyq.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-slate-700 dark:text-slate-300">{pyq.exam} ({pyq.year}) • {pyq.subject}</span>
                          <span className="font-bold text-amber-700 dark:text-amber-400">{pyq.marks} Marks</span>
                        </div>
                        <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{pyq.question}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Courses Match */}
              {matchedCourses.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    <span>Official UG Courses ({matchedCourses.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {matchedCourses.map((course) => (
                      <div
                        key={course.id}
                        className="p-3.5 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              course.id === "course-yt-free" ? "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800" : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                            }`}>
                              {course.priceType}
                            </span>
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                              {course.title}
                            </h5>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{course.description}</p>
                        </div>
                        {course.id === "course-yt-free" ? (
                          <a
                            href={course.youtubeUrl || OFFICIAL_YOUTUBE_CHANNEL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 shadow-2xs"
                          >
                            <Youtube className="w-3.5 h-3.5" />
                            <span>Watch</span>
                          </a>
                        ) : (
                          <a
                            href={course.whatsappLink || `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20purchase%20and%20enroll%20in%20${encodeURIComponent(course.title)}!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 shadow-2xs"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Contact Us</span>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
