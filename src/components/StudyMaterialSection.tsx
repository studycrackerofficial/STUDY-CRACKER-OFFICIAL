import React, { useState } from "react";
import { BookOpen, FileText, Download, Star, ExternalLink, FlaskConical, Search, Filter, Sparkles, CheckCircle2, ChevronRight, Eye, GraduationCap, Clock, Award, Youtube, MessageCircle, Printer } from "lucide-react";
import { SAMPLE_NOTES, SAMPLE_PYQS, SAMPLE_COURSES, VIRTUAL_LABS, OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_WHATSAPP_NUMBER } from "../data/mockData";
import { StudyNote, PYQuestion, Course } from "../types";
import { PDFDocumentViewerModal } from "./PDFDocumentViewerModal";

interface StudyMaterialSectionProps {
  onOpenVirtualLab: (labId?: string) => void;
  onOpenAISakha: (prompt?: string) => void;
}

export const StudyMaterialSection: React.FC<StudyMaterialSectionProps> = ({ onOpenVirtualLab, onOpenAISakha }) => {
  const [activeTab, setActiveTab] = useState<"notes" | "pyqs" | "courses">("notes");
  const [selectedStream, setSelectedStream] = useState<string>("All");
  const [selectedSemester, setSelectedSemester] = useState<string>("All");
  const [activePdfDocument, setActivePdfDocument] = useState<StudyNote | PYQuestion | null>(null);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  const streams = [
    "All",
    "B.Sc Physics",
    "B.Sc Chemistry",
    "B.Sc Maths",
    "B.Sc Botany / Zoology",
    "B.Tech CSE / IT / BCA / B.Sc CS",
    "B.Tech (All Branches)"
  ];

  const filteredNotes = SAMPLE_NOTES.filter((note) => {
    const streamMatch = selectedStream === "All" || note.stream.toLowerCase().includes(selectedStream.toLowerCase()) || selectedStream.toLowerCase().includes(note.subject.toLowerCase());
    const semesterMatch = selectedSemester === "All" || note.semester.toString() === selectedSemester;
    return streamMatch && semesterMatch;
  });

  const filteredPyqs = SAMPLE_PYQS.filter((pyq) => {
    const streamMatch = selectedStream === "All" || pyq.stream.toLowerCase().includes(selectedStream.toLowerCase()) || pyq.subject.toLowerCase().includes(selectedStream.toLowerCase());
    const semesterMatch = selectedSemester === "All" || pyq.semester.toString() === selectedSemester;
    return streamMatch && semesterMatch;
  });

  const handleDownload = (title: string) => {
    setDownloadSuccessMessage(`Downloading "${title}" official UG study material PDF...`);
    setTimeout(() => {
      setDownloadSuccessMessage(null);
    }, 3500);
  };

  return (
    <section id="study-material" className="py-20 bg-[#F8FAFC] dark:bg-[#080E1E] border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800/80 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>UG Academic Resource Center</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-academic text-[#0B1B3D] dark:text-slate-100 tracking-tight">
            Study Material, PYQs & Courses
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Curated syllabus notes, formula sheets, and university PYQs. Providing 
            <strong className="text-red-600 dark:text-red-400 font-bold"> 2 Courses: Free in YouTube</strong> and 
            <strong className="text-emerald-700 dark:text-emerald-400 font-bold"> for Course Purchase Contact Us</strong>.
          </p>
        </div>

        {/* Highlighted B.Sc Virtual Lab Banner Card */}
        <div className="mb-12 bg-gradient-to-r from-[#0B1B3D] via-[#0F2137] to-[#0047BA] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-blue-900/40">
          <div className="absolute right-0 top-0 w-96 h-full bg-[radial-gradient(ellipse_at_top_right,#FF7A00_0%,transparent_60%)] opacity-20 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00C0FF]/20 text-[#00C0FF] border border-[#00C0FF]/30 text-xs font-bold uppercase tracking-wider">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>All B.Sc Streams Covered</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-academic text-white">
                Interactive Virtual Lab — Practice Before Your College Practicals
              </h3>
              <p className="text-sm text-slate-200 max-w-2xl leading-relaxed">
                Featuring lab activities for <strong>every B.Sc stream</strong>: Optics Prism Refraction, Pendulum 'g' gravity, Ohm's Law, Acid-Base Titration curves, Flame Test salt analysis, Newton-Raphson math, Virtual Light Microscope for Plant Cells/Stomata, Photosynthesis rate, and Logic Gates!
              </p>
              
              <div className="flex flex-wrap gap-2 pt-1">
                {VIRTUAL_LABS.slice(0, 5).map((lab) => (
                  <button
                    key={lab.id}
                    onClick={() => onOpenVirtualLab(lab.id)}
                    className="text-xs bg-white/10 hover:bg-white/20 text-slate-100 px-3 py-1.5 rounded-lg border border-white/20 transition-colors flex items-center gap-1.5 cursor-pointer"
                    id={`btn-banner-lab-${lab.id}`}
                  >
                    <span>{lab.title.split("&")[0].split("—")[0].trim()}</span>
                    <ChevronRight className="w-3 h-3 text-[#00C0FF]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={() => onOpenVirtualLab()}
                className="w-full py-3.5 px-6 bg-[#FF7A00] hover:bg-[#E66E00] text-slate-950 font-extrabold text-sm sm:text-base rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-launch-virtuallab-primary"
              >
                <FlaskConical className="w-5 h-5" />
                <span>Launch B.Sc Virtual Lab</span>
              </button>
              <button
                onClick={() => onOpenAISakha()}
                className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-link-sakha-cta"
              >
                <Sparkles className="w-4 h-4 text-[#FFB703]" />
                <span>Ask AI Sakha (Lab Viva & Doubts)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Download toast */}
        {downloadSuccessMessage && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-semibold flex items-center gap-2 shadow-sm animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{downloadSuccessMessage}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div id="courses" className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center bg-slate-200/80 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-300 dark:border-slate-700 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("notes")}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "notes"
                  ? "bg-[#0066FF] text-white shadow-sm"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
              id="tab-btn-notes"
            >
              <FileText className="w-4 h-4" />
              <span>Study Notes & Syllabus</span>
            </button>

            <button
              onClick={() => setActiveTab("pyqs")}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "pyqs"
                  ? "bg-[#0066FF] text-white shadow-sm"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
              id="tab-btn-pyqs"
            >
              <GraduationCap className="w-4 h-4" />
              <span>University Solved PYQs</span>
            </button>

            <button
              onClick={() => setActiveTab("courses")}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === "courses"
                  ? "bg-[#0066FF] text-white shadow-sm"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
              id="tab-btn-courses"
            >
              <Youtube className="w-4 h-4 text-red-500" />
              <span>2 Courses (Free & Purchase)</span>
            </button>
          </div>

          {/* Filters for Notes and PYQs */}
          {(activeTab === "notes" || activeTab === "pyqs") && (
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <Filter className="w-3.5 h-3.5 text-[#0066FF] dark:text-blue-400" />
                <span className="font-semibold">Stream:</span>
              </div>
              <select
                value={selectedStream}
                onChange={(e) => setSelectedStream(e.target.value)}
                className="text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-[#0066FF]"
                id="select-stream-filter"
              >
                {streams.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-[#0066FF]"
                id="select-semester-filter"
              >
                <option value="All">All Semesters</option>
                <option value="1">Sem 1</option>
                <option value="2">Sem 2</option>
                <option value="3">Sem 3</option>
                <option value="4">Sem 4</option>
              </select>
            </div>
          )}
        </div>


        {/* 1. Study Notes Tab Content */}
        {activeTab === "notes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#0066FF]/60 dark:hover:border-blue-500/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-md border border-blue-100 dark:border-blue-900/50">
                      {note.subject} • Sem {note.semester}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{note.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold font-academic text-slate-900 dark:text-slate-100 leading-snug">
                    {note.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Stream: <strong>{note.stream}</strong>
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 line-clamp-2 leading-relaxed">
                    {note.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {note.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{note.pages} Pages</span> • <span>{note.downloads.toLocaleString()} DLs</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActivePdfDocument(note)}
                      className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-[#0066FF] dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors"
                      title="Open Official PDF Document"
                      id={`btn-view-${note.id}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActivePdfDocument(note)}
                      className="py-2 px-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
                      id={`btn-download-${note.id}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>View / Download PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Solved PYQs Tab Content */}
        {activeTab === "pyqs" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPyqs.map((pyq) => (
              <div
                key={pyq.id}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#0066FF]/60 dark:hover:border-blue-500/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded">
                        {pyq.exam} ({pyq.year})
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Sem {pyq.semester}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      pyq.difficulty === "Easy" ? "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300" : pyq.difficulty === "Medium" ? "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300" : "bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300"
                    }`}>
                      {pyq.difficulty} • {pyq.marks} Marks
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {pyq.question}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
                    Topic: {pyq.topic} | Stream: {pyq.stream}
                  </p>

                  <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 line-clamp-2 font-mono">
                    {pyq.modelSolution}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Verified Model Solution</span>
                  <button
                    onClick={() => setActivePdfDocument(pyq)}
                    className="py-2 px-4 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
                    id={`btn-solution-${pyq.id}`}
                  >
                    <span>View Full Solved PDF</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. Courses Tab Content: 2 Courses (1. Free in YouTube & 2. For Course Purchase Contact Us) */}
        {activeTab === "courses" && (
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/80">
                Official UG Course Offerings
              </span>
              <h3 className="text-2xl font-bold font-academic text-slate-900 dark:text-slate-100 mt-2">
                We Provide 2 Comprehensive UG Courses
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Choose between our 100% Free full video syllabus on YouTube or our interactive live batch with 1-on-1 mentorship (For Course Purchase: Contact Us).
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Course 1: Free in YouTube */}
              {SAMPLE_COURSES.filter(c => c.id === "course-yt-free").map((course) => (
                <div
                  key={course.id}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-red-200 dark:border-red-900/60 hover:border-red-500 shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 bg-red-600 text-white text-[11px] font-black uppercase px-4 py-1.5 rounded-bl-2xl tracking-wider shadow-sm flex items-center gap-1.5">
                    <Youtube className="w-3.5 h-3.5" />
                    <span>Free in YouTube</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-3 py-1 rounded-full border border-red-100 dark:border-red-900/50">
                        Course 1 • Free on YouTube
                      </span>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-100 dark:border-amber-900/50">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                      </div>
                    </div>

                    <h4 className="text-xl font-bold font-academic text-slate-900 dark:text-slate-100 leading-snug">
                      {course.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                      By <strong>{course.instructor}</strong> ({course.instructorTitle})
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Modules Checklist */}
                    <div className="mt-5 space-y-2 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Course Modules Included:
                      </span>
                      {course.modules.map((mod, idx) => (
                        <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key Perks */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {course.features.map((feat, i) => (
                        <div key={i} className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-red-600 dark:text-red-400" />
                      <span className="font-semibold">{course.duration}</span>
                    </div>

                    <a
                      href={course.youtubeUrl || OFFICIAL_YOUTUBE_CHANNEL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto py-3 px-6 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      id="btn-watch-course-free-yt"
                    >
                      <Youtube className="w-4 h-4" />
                      <span>Watch Free on YouTube (@STUDYCRACKEROFFICIAL)</span>
                    </a>
                  </div>
                </div>
              ))}

              {/* Course 2: For Course Purchase Contact Us */}
              {SAMPLE_COURSES.filter(c => c.id === "course-purchase-contact").map((course) => (
                <div
                  key={course.id}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 dark:border-emerald-800/80 hover:border-emerald-500 shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[11px] font-black uppercase px-4 py-1.5 rounded-bl-2xl tracking-wider shadow-sm flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Course Purchase (Contact Us)</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                        Course 2 • Live Batch & Mentorship
                      </span>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-100 dark:border-amber-900/50">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{course.rating}</span>
                      </div>
                    </div>

                    <h4 className="text-xl font-bold font-academic text-slate-900 dark:text-slate-100 leading-snug">
                      {course.title}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                      Lead Mentors: <strong>{course.instructor}</strong> ({course.instructorTitle})
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Modules Checklist */}
                    <div className="mt-5 space-y-2 bg-emerald-50/50 dark:bg-slate-800/80 p-4 rounded-2xl border border-emerald-200/80 dark:border-slate-700">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        Interactive Live Cohort Features:
                      </span>
                      {course.modules.map((mod, idx) => (
                        <div key={idx} className="text-xs text-slate-800 dark:text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key Perks */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {course.features.map((feat, i) => (
                        <div key={i} className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{course.price}</span>
                    </div>

                    <a
                      href={course.whatsappLink || `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20purchase%20and%20enroll%20in%20the%20Comprehensive%20UG%20Full%20Semester%20Course!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      id="btn-course-purchase-whatsapp"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Contact Us to Purchase (+91 88954 91730)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* PDF Document Viewer Modal */}
      {activePdfDocument && (
        <PDFDocumentViewerModal
          document={activePdfDocument}
          onClose={() => setActivePdfDocument(null)}
          onOpenAISakha={onOpenAISakha}
        />
      )}
    </section>
  );
};
