import React, { useState } from "react";
import { X, Printer, Download, Copy, Check, Sparkles, BookOpen, FileText, Share2, ZoomIn, ZoomOut, CheckCircle2, Award, ShieldCheck, GraduationCap } from "lucide-react";
import { StudyNote, PYQuestion } from "../types";
import { OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_WHATSAPP_PHONE } from "../data/mockData";

interface PDFDocumentViewerModalProps {
  document: StudyNote | PYQuestion | null;
  onClose: () => void;
  onOpenAISakha?: (prompt?: string) => void;
}

export const PDFDocumentViewerModal: React.FC<PDFDocumentViewerModalProps> = ({
  document,
  onClose,
  onOpenAISakha,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copied, setCopied] = useState<boolean>(false);

  if (!document) return null;

  const isNote = "syllabusUnits" in document || "summary" in document;
  const note = isNote ? (document as StudyNote) : null;
  const pyq = !isNote ? (document as PYQuestion) : null;

  const title = isNote ? note?.title : pyq?.question;
  const subject = isNote ? note?.subject : pyq?.subject;
  const stream = isNote ? note?.stream : pyq?.stream;
  const semester = isNote ? note?.semester : pyq?.semester;
  const university = isNote ? note?.odishaUniversity : pyq?.odishaUniversity;
  const paperCode = isNote ? note?.paperCode : pyq?.paperCode;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    let content = `========================================================================\n`;
    content += `STUDY CRACKER — UG ACADEMIC REPOSITORY (NEP-2020 MODEL)\n`;
    content += `Tagline: "We Believe in trust. Not in Words...!!!"\n`;
    content += `========================================================================\n\n`;
    content += `TITLE: ${title}\n`;
    content += `SUBJECT: ${subject} | STREAM: ${stream} | SEMESTER: ${semester}\n`;
    content += `PAPER CODE: ${paperCode || "UG-CORE"} | UNIVERSITY: ${university || "Odisha State Universities"}\n`;
    content += `OFFICIAL CHANNELS: YouTube: ${OFFICIAL_YOUTUBE_CHANNEL} | WhatsApp: ${OFFICIAL_WHATSAPP_PHONE}\n\n`;
    content += `------------------------------------------------------------------------\n\n`;

    if (note) {
      content += `ABSTRACT & SUMMARY:\n${note.summary}\n\n`;
      content += `KEY SYLLABUS TOPICS:\n`;
      note.keyTopics.forEach((t, i) => {
        content += `${i + 1}. ${t}\n`;
      });
      content += `\n`;

      if (note.syllabusUnits && note.syllabusUnits.length > 0) {
        content += `DETAILED UNIT-WISE BREAKDOWN:\n`;
        note.syllabusUnits.forEach((u) => {
          content += `\n[UNIT ${u.unitNumber}: ${u.title}]\n`;
          u.content.forEach((item) => {
            content += `  • ${item}\n`;
          });
        });
      }
    } else if (pyq) {
      content += `EXAMINATION: ${pyq.exam} (${pyq.year})\n`;
      content += `MARKS: ${pyq.marks} Marks | QUESTION TYPE: ${pyq.questionType}\n\n`;
      content += `QUESTION:\n${pyq.question}\n\n`;
      content += `MARKING SCHEME BLUEPRINT:\n${pyq.markingScheme}\n\n`;
      content += `COMPLETE MODEL SOLUTION & DERIVATION:\n${pyq.modelSolution}\n\n`;
    }

    content += `\n========================================================================\n`;
    content += `© Study Cracker Education Network. All Rights Reserved.\n`;
    content += `========================================================================\n`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = `${(title || "study-material").toLowerCase().replace(/[^a-z0-9]/g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const raw = `${title}\n\n${isNote ? note?.summary : pyq?.modelSolution}`;
    navigator.clipboard.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-100 dark:bg-slate-900 rounded-3xl max-w-5xl w-full h-[95vh] shadow-2xl border border-slate-300 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* PDF Top Toolbar (Hidden when printing) */}
        <div className="p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-red-600 text-white font-black text-[10px] uppercase px-2 py-0.5 rounded">
                  PDF Document
                </span>
                <span className="text-xs text-slate-300 font-semibold truncate max-w-[200px] sm:max-w-md">
                  {paperCode ? `${paperCode} • ` : ""}{subject}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Official Odisha NEP-2020 Model Curriculum • Printable A4 Format
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-800 rounded-xl p-1 border border-slate-700">
              <button
                onClick={() => setZoomLevel((prev) => Math.max(75, prev - 15))}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono px-2 text-slate-300">{zoomLevel}%</span>
              <button
                onClick={() => setZoomLevel((prev) => Math.min(135, prev + 15))}
                className="p-1.5 text-slate-300 hover:text-white rounded-lg cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer"
              title="Copy notes content"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
            </button>

            <button
              onClick={handleDownloadText}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer"
              title="Download Notes file"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Save .txt</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm"
              id="btn-print-pdf-doc"
              title="Print or Save as PDF"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            {onOpenAISakha && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAISakha(`Please provide an in-depth chapter notes derivation and university questions with solutions for: ${title}`);
                }}
                className="px-3 py-1.5 bg-[#FF7A00] hover:bg-[#E66E00] text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="Expand in AI Sakha"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden md:inline">AI Sakha Tutor</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer ml-1"
              id="btn-close-pdf-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable PDF Document Canvas / A4 Paper View */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-200/80 dark:bg-slate-950/90 flex justify-center">
          <div
            className="bg-white text-slate-900 shadow-2xl rounded-xl border border-slate-300 dark:border-slate-800 w-full max-w-4xl p-6 sm:p-12 transition-all duration-200 relative overflow-hidden"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          >
            {/* Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none rotate-[-30deg]">
              <span className="text-7xl sm:text-9xl font-black font-academic text-slate-900 tracking-widest">
                STUDY CRACKER
              </span>
            </div>

            {/* Document Header (Letterhead) */}
            <div className="border-b-2 border-slate-900 pb-5 mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0066FF] flex items-center justify-center text-white font-black text-sm">
                      SC
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black font-academic tracking-tight text-[#0B1B3D]">
                      STUDY CRACKER
                    </h1>
                  </div>
                  <p className="text-[11px] font-bold text-[#FF7A00] tracking-wide mt-0.5">
                    "We Believe in trust. Not in Words...!!!"
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    State Undergraduate Academic Repository • Odisha NEP-2020 Model Curriculum
                  </p>
                </div>

                <div className="sm:text-right border-l sm:border-l-0 pl-3 sm:pl-0 border-slate-300 text-xs text-slate-600 space-y-0.5">
                  <div className="font-bold text-slate-900">{university || "All Odisha State Universities"}</div>
                  <div>Paper: <strong className="text-[#0066FF]">{paperCode || "Core Subject"}</strong></div>
                  <div>Stream: <strong>{stream}</strong> (Semester {semester})</div>
                  <div className="text-[10px] text-slate-500">Verified Academic Edition • 2024-2026</div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>OSHEC Approved UGC Model Syllabus</span>
                </span>
                <span className="text-slate-500">
                  Prepared by: <strong className="text-slate-800">{note?.author || "Odisha State Academic Faculty Wing"}</strong>
                </span>
              </div>
            </div>

            {/* Document Title Banner */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
                {subject} • {isNote ? "Complete Course Notes & Derivation Bank" : "Solved University PYQ"}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-academic text-slate-900 mt-1 leading-snug">
                {title}
              </h2>
            </div>

            {/* NOTE VIEW CONTENT */}
            {isNote && note && (
              <div className="space-y-8 text-slate-800 leading-relaxed text-sm sm:text-base">
                {/* 1. Abstract & Executive Summary */}
                <div>
                  <h3 className="text-base font-bold font-academic text-[#0B1B3D] border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#0066FF]" />
                    <span>1. Abstract & Chapter Overview</span>
                  </h3>
                  <p className="text-slate-700 leading-relaxed bg-blue-50/30 p-4 rounded-xl border border-blue-100 text-sm">
                    {note.summary}
                  </p>
                </div>

                {/* 2. Key Syllabus Topics Checklist */}
                <div>
                  <h3 className="text-base font-bold font-academic text-[#0B1B3D] border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF]" />
                    <span>2. Core Examination Topics</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {note.keyTopics.map((topic, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#0066FF]/10 text-[#0066FF] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="font-medium">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Detailed Syllabus Units & Rigorous Proofs */}
                {note.syllabusUnits && note.syllabusUnits.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold font-academic text-[#0B1B3D] border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#0066FF]" />
                      <span>3. Unit-by-Unit Theoretical Blueprint & Derivations</span>
                    </h3>
                    <div className="space-y-4">
                      {note.syllabusUnits.map((unit) => (
                        <div key={unit.unitNumber} className="border border-slate-200 rounded-2xl p-5 bg-white shadow-xs">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-[#0B1B3D] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                              UNIT {unit.unitNumber}
                            </span>
                            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                              {unit.title}
                            </h4>
                          </div>
                          <ul className="mt-3 space-y-2">
                            {unit.content.map((item, idx) => (
                              <li key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Odisha Exam Scoring Blueprint */}
                <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 text-xs sm:text-sm space-y-2">
                  <div className="font-bold text-amber-900 flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>Odisha University Semester Examination Advice</span>
                  </div>
                  <p className="text-amber-800 leading-relaxed">
                    • <strong>Part A (1-2 Marks):</strong> Always write the standard SI units, mathematical domain definitions, and boundary limits.<br />
                    • <strong>Part B (5 Marks):</strong> Include a labeled diagram + governing equations + statement of physical significance.<br />
                    • <strong>Part C (10 Marks):</strong> Structure your answer in three distinct steps: (1) System Assumptions & Schematics, (2) Step-by-step rigorous algebraic/calculus derivation, (3) Boundary condition interpretations and physical applications.
                  </p>
                </div>
              </div>
            )}

            {/* PYQ VIEW CONTENT */}
            {!isNote && pyq && (
              <div className="space-y-8 text-slate-800 leading-relaxed text-sm sm:text-base">
                {/* Exam Meta Banner */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Exam Year</span>
                    <strong className="text-slate-900 text-sm">{pyq.year}</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Marks Value</span>
                    <strong className="text-[#0066FF] text-sm">{pyq.marks} Marks</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Question Type</span>
                    <strong className="text-slate-900 text-xs truncate block">{pyq.questionType}</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">Difficulty</span>
                    <strong className="text-emerald-700 text-sm">{pyq.difficulty}</strong>
                  </div>
                </div>

                {/* Question Box */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    University Examination Question:
                  </h3>
                  <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-200 text-base sm:text-lg font-bold text-slate-900 leading-relaxed font-academic">
                    {pyq.question}
                  </div>
                </div>

                {/* Marking Scheme */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Official Marking Blueprint & Step Breakdown:
                  </h3>
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs sm:text-sm text-amber-900 font-medium">
                    {pyq.markingScheme}
                  </div>
                </div>

                {/* Model Solution */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Textbook-Grade Step-by-Step Model Solution:
                  </h3>
                  <div className="p-6 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto shadow-inner">
                    {pyq.modelSolution}
                  </div>
                </div>
              </div>
            )}

            {/* Document Footer */}
            <div className="mt-12 pt-6 border-t-2 border-slate-900 text-center text-xs text-slate-500 space-y-1">
              <p className="font-bold text-slate-800">
                Study Cracker — "We Believe in trust. Not in Words...!!!"
              </p>
              <p>
                Official YouTube: @STUDYCRACKEROFFICIAL • Support & WhatsApp Batches: +91 88954 91730
              </p>
              <p className="text-[10px] text-slate-400">
                For educational study purposes only. Aligned with Odisha State Higher Education Council (OSHEC) NEP-2020 UG Syllabus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
