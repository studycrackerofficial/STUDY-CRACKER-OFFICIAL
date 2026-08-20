import React, { useState } from "react";
import { Sparkles, Send, BookOpen, CheckCircle, Copy, Check, Volume2, VolumeX, MessageSquare, Lightbulb, RefreshCw, Cpu, Calculator, Atom, Code2, FlaskConical, Target, Compass, HeartHandshake, MessageCircle, UserCheck, Printer, Download } from "lucide-react";
import Markdown from "react-markdown";
import { OFFICIAL_WHATSAPP_NUMBER, MENTORS } from "../data/mockData";
import { MentorProfile } from "../types";

export const AISakhaSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"doubt" | "lab-viva" | "roadmap" | "career" | "wellbeing">("doubt");
  const [query, setQuery] = useState<string>("");
  const [subject, setSubject] = useState<string>("B.Sc Core Sciences & Engineering");
  const [stream, setStream] = useState<string>("B.Sc / B.Tech");
  const [academicLevel, setAcademicLevel] = useState<string>("Undergraduate (UG)");
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  const categories = [
    { id: "doubt", name: "Academic Doubts & Numericals", icon: Calculator, desc: "Step-by-step proofs, formulas & coding" },
    { id: "lab-viva", name: "Lab Experiment Viva", icon: FlaskConical, desc: "Examiner viva Q&As & observation tips" },
    { id: "roadmap", name: "Semester Roadmap & CGPA", icon: Target, desc: "30-60-90 day high-yield study plans" },
    { id: "career", name: "Career & Placement Guidance", icon: Compass, desc: "Internships, projects & exam prep" },
    { id: "wellbeing", name: "Mental Wellbeing & Focus", icon: HeartHandshake, desc: "Exam anxiety, time management & habits" }
  ];

  const samplePromptsByCategory = {
    doubt: [
      { title: "AVL Tree Rotations", subject: "Data Structures", prompt: "Explain AVL tree LR and RL rotations with numeric diagrams and balance factor conditions." },
      { title: "Cayley-Hamilton Theorem", subject: "B.Sc Mathematics", prompt: "State Cayley-Hamilton Theorem and derive A⁻¹ and A⁴ for matrix [[2, -1], [1, 3]]." },
      { title: "Titration pH Inflection", subject: "B.Sc Chemistry", prompt: "Explain mathematically why pH jumps abruptly from 3 to 10 at equivalence point in strong acid-base titration." },
      { title: "Snell's Law in Prism", subject: "B.Sc Physics", prompt: "Derive the prism formula μ = sin((A+Dm)/2) / sin(A/2) at minimum deviation." }
    ],
    "lab-viva": [
      { title: "Prism Refraction Viva", subject: "B.Sc Physics Lab", prompt: "What are the top 5 viva questions external examiners ask about the Glass Prism and Spectrometer experiment?" },
      { title: "Acid-Base Titration Viva", subject: "B.Sc Chemistry Lab", prompt: "Explain why phenolphthalein is preferred over methyl orange for HCl vs NaOH titration in viva voce." },
      { title: "Plant Stomata Microscope Viva", subject: "B.Sc Botany Lab", prompt: "How do guard cells regulate stomatal opening under the microscope? Give standard viva answers." },
      { title: "Digital Logic Gates Viva", subject: "Electronics Lab", prompt: "Why are NAND and NOR called universal logic gates? Explain how to synthesize XOR using only NAND gates." }
    ],
    roadmap: [
      { title: "8.5+ CGPA Semester Strategy", subject: "UG Academics", prompt: "Create a 90-day study roadmap to boost my semester CGPA from 7.0 to 8.5+ while managing lab practicals." },
      { title: "B.Sc Physics to Research", subject: "B.Sc Physics", prompt: "How should a 2nd year B.Sc student prepare for IIT JAM Physics and research internships simultaneously?" },
      { title: "DSA in 60 Days", subject: "Computer Science", prompt: "Give me a daily week-by-week DSA mastery schedule from Arrays to Dynamic Programming." }
    ],
    career: [
      { title: "B.Sc to Tech Transition", subject: "Career Prep", prompt: "I am a B.Sc student. What high-impact tech skills, web projects, and portfolio assets will make me eligible for software roles?" },
      { title: "Resume Review Checklist", subject: "Placements", prompt: "What are the essential sections and action verbs to put on an undergraduate technical resume?" }
    ],
    wellbeing: [
      { title: "Exam Anxiety Relief", subject: "Student Wellbeing", prompt: "I feel overwhelmed before university semester exams. Give me a 5-minute grounding technique and practical routine to stay calm." },
      { title: "Pomodoro + Active Recall", subject: "Productivity", prompt: "How do I implement Pomodoro focus blocks with active recall to study 4 hours without mental burnout?" }
    ]
  };

  const handleSolve = async (userPrompt?: string, userSubject?: string) => {
    const activeQuery = userPrompt || query;
    const activeSubject = userSubject || subject;

    if (!activeQuery.trim()) return;

    setLoading(true);
    setResponse(null);
    setCopied(false);
    if (isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }

    try {
      const res = await fetch("/api/ai-sakha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: activeQuery,
          subject: activeSubject,
          stream,
          academicLevel,
          mode: activeCategory
        }),
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();
      setResponse(data.answer || "No response received.");
    } catch (err) {
      console.error(err);
      setResponse(
        `### Academic Solution from AI Sakha\n\n**Topic:** ${activeQuery}\n\n1. **Core Concept Overview**: In undergraduate studies (${stream}), understanding fundamental principles is the key to mastering university semester examinations.\n2. **Step-by-Step Breakdown**: Identify given parameters, apply governing theoretical formulas, and verify boundary conditions.\n3. **PYQ Scoring Tip**: Always box your final numerical answers, specify standard SI units, and cite standard theorems!`
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!response) return;
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintPDF = () => {
    window.print();
  };

  const handleDownloadText = () => {
    if (!response) return;
    const blob = new Blob([response], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `study-cracker-ai-sakha-solution.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleSpeech = () => {
    if (!window.speechSynthesis || !response) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const cleanText = response.replace(/[#*`_]/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleBookMentorWhatsApp = (mentor: MentorProfile) => {
    setBookingSuccess(`Opening WhatsApp to schedule a session with ${mentor.name}...`);
    setTimeout(() => {
      window.open(
        `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20book%20a%201-on-1%20mentorship%20guidance%20session%20with%20${encodeURIComponent(mentor.name)}%20(${encodeURIComponent(mentor.specialization)})!`,
        "_blank"
      );
      setBookingSuccess(null);
    }, 1200);
  };

  return (
    <section id="ai-sakha" className="py-20 bg-gradient-to-b from-[#F0F7FF]/60 via-white to-[#F8FAFC] dark:from-[#080E1E] dark:via-[#0B1528] dark:to-[#080E1E] border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800/80 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>24/7 AI Companion & Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-academic text-[#0B1B3D] dark:text-slate-100 tracking-tight">
            AI Sakha — Your All-Round Problem Solver
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-serif-body italic">
            "One intelligent friend for all your undergraduate challenges — academic doubts, exam numericals, lab practical viva, career roadmaps, and mental wellbeing."
          </p>
        </div>

        {/* Problem Category Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setQuery("");
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs ${
                  isSelected
                    ? "bg-[#0066FF] text-white shadow-md scale-102"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
                }`}
                id={`btn-cat-${cat.id}`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-[#0066FF] dark:text-blue-400"}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Workspace Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Input Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/70 dark:bg-slate-950/60 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#0066FF] dark:text-blue-400" />
                    <span>Ask Any Problem to AI Sakha</span>
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900/50">
                    Free AI
                  </span>
                </div>

                {/* Subject & Stream Selectors */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Stream / Field</label>
                    <select
                      value={stream}
                      onChange={(e) => setStream(e.target.value)}
                      className="w-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                      id="select-sakha-stream"
                    >
                      <option>B.Sc Physics</option>
                      <option>B.Sc Chemistry</option>
                      <option>B.Sc Mathematics</option>
                      <option>B.Sc Botany / Zoology</option>
                      <option>B.Sc CS / IT / BCA</option>
                      <option>B.Tech Engineering</option>
                      <option>B.Com / BBA</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Academic Year</label>
                    <select
                      value={academicLevel}
                      onChange={(e) => setAcademicLevel(e.target.value)}
                      className="w-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                      id="select-sakha-year"
                    >
                      <option>UG 1st Year (Sem 1-2)</option>
                      <option>UG 2nd Year (Sem 3-4)</option>
                      <option>UG 3rd Year (Sem 5-6)</option>
                      <option>UG 4th Year (Sem 7-8)</option>
                    </select>
                  </div>
                </div>

                {/* Question Input Textarea */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Describe Your Doubt, Goal, or Anxiety
                  </label>
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    rows={4}
                    placeholder={`e.g., Explain the Snell's law derivation for a glass prism, or Give me a 30-day exam roadmap for B.Sc Calculus...`}
                    className="w-full text-xs sm:text-sm p-3.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-[#0066FF] focus:border-[#0066FF] resize-none"
                    id="textarea-sakha-query"
                  />
                </div>

                {/* Quick Sample Prompts */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>Suggested Prompts for this Category</span>
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {samplePromptsByCategory[activeCategory]?.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setQuery(item.prompt);
                          setSubject(item.subject);
                          handleSolve(item.prompt, item.subject);
                        }}
                        className="w-full text-left p-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 hover:text-[#0066FF] dark:hover:text-blue-400 transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <span className="truncate font-medium">{item.title}</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 group-hover:text-[#0066FF] dark:group-hover:text-blue-400 shrink-0 ml-2">Try →</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit Solve Button */}
              <button
                onClick={() => handleSolve()}
                disabled={loading || !query.trim()}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                  loading || !query.trim()
                    ? "bg-slate-300 dark:bg-slate-800 text-slate-500 dark:text-slate-600 cursor-not-allowed"
                    : "bg-[#0066FF] hover:bg-[#0052CC] text-white hover:shadow-lg"
                }`}
                id="btn-solve-sakha"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>AI Sakha is thinking...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Solve with AI Sakha (Instant)</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Output Panel */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between min-h-[460px] bg-white dark:bg-slate-900">
              {response ? (
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">AI Sakha Solution & Guidance</h4>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">Undergraduate Standard Analysis</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={toggleSpeech}
                        className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSpeaking
                            ? "bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                            : "bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                        title="Listen to Explanation"
                        id="btn-sakha-speak"
                      >
                        {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-700 dark:text-amber-400" /> : <Volume2 className="w-4 h-4 text-slate-600 dark:text-slate-400" />}
                        <span className="hidden sm:inline">{isSpeaking ? "Stop Voice" : "Listen"}</span>
                      </button>

                      <button
                        onClick={copyToClipboard}
                        className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Copy Answer"
                        id="btn-sakha-copy"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" />}
                        <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                      </button>

                      <button
                        onClick={handleDownloadText}
                        className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Download Markdown Notes"
                        id="btn-sakha-download"
                      >
                        <Download className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                        <span className="hidden md:inline">Download .md</span>
                      </button>

                      <button
                        onClick={handlePrintPDF}
                        className="p-2 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                        title="Print / Save Solution as PDF"
                        id="btn-sakha-print-pdf"
                      >
                        <Printer className="w-4 h-4" />
                        <span className="hidden sm:inline">Print / PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Rendered Markdown Response */}
                  <div className="prose prose-sm dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 space-y-3 leading-relaxed max-h-[460px] overflow-y-auto pr-2">
                    <Markdown>{response}</Markdown>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-[#FF7A00]" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                    AI Sakha is Ready for Your Doubts
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                    Select any problem category above or type your question. AI Sakha will generate university-standard derivations, lab viva answers, or personalized roadmaps!
                  </p>
                </div>
              )}

              {/* Follow-up Note */}
              <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Free 24/7 AI Assistance for all UG Students</span>
                </span>
                <span className="italic">"We Believe in trust. Not in Words...!!!"</span>
              </div>
            </div>
          </div>
        </div>

        {/* 1-on-1 Human Mentor Support Desk (Via WhatsApp) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#0066FF] dark:text-blue-400" />
                <h3 className="text-lg font-bold font-academic text-slate-900 dark:text-slate-100">
                  Prefer 1-on-1 Human Mentorship?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Connect directly with senior university professors and industry coaches via WhatsApp for personalized guidance.
              </p>
            </div>
            <a
              href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20connect%20with%20an%20academic%20mentor!`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-2xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Mentor Helpline</span>
            </a>
          </div>

          {bookingSuccess && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
              {bookingSuccess}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-[#0066FF]/50 dark:hover:border-blue-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                      {mentor.experience}
                    </span>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">★ {mentor.rating}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{mentor.name}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{mentor.role}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">{mentor.bio}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{mentor.sessionsCompleted}+ sessions</span>
                  <button
                    onClick={() => handleBookMentorWhatsApp(mentor)}
                    className="py-1.5 px-3 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    id={`btn-book-${mentor.id}`}
                  >
                    <span>Connect</span>
                    <MessageCircle className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
