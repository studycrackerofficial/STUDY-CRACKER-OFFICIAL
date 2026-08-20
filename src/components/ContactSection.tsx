import React, { useState } from "react";
import { MessageCircle, Mail, Phone, MapPin, Youtube, Send, CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";
import { OFFICIAL_WHATSAPP_NUMBER, OFFICIAL_WHATSAPP_PHONE, OFFICIAL_YOUTUBE_CHANNEL, OFFICIAL_EMAIL } from "../data/mockData";

export const ContactSection: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [stream, setStream] = useState<string>("B.Sc (Physics/Chemistry/Maths/Bio/CS)");
  const [inquiryType, setInquiryType] = useState<string>("UG Batch Admissions");
  const [message, setMessage] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Direct WhatsApp redirect with prefilled text
    const text = `*New Study Cracker Inquiry*%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email || "Not specified")}%0A*Stream:* ${encodeURIComponent(stream)}%0A*Inquiry Type:* ${encodeURIComponent(inquiryType)}%0A*Message:* ${encodeURIComponent(message)}`;
    
    window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setMessage("");
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0B1329] border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#0066FF] dark:text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800/80 mb-3">
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Connect Directly with Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-academic text-[#0B1B3D] dark:text-slate-100 tracking-tight">
            Contact & UG Batch Admissions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-serif-body italic">
            "For batch inquiries, admissions, study material feedback, or 1-on-1 counseling, reach out directly through WhatsApp or YouTube."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* WhatsApp Priority Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100/60 dark:from-emerald-950/50 dark:to-emerald-900/30 border-2 border-emerald-300 dark:border-emerald-700/60 text-slate-900 dark:text-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 px-2 py-0.5 rounded">
                    Primary Helpline
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">WhatsApp Official Desk</h3>
                </div>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Message us on WhatsApp for fast-track live batch admissions, mentor schedules, and direct assistance.
              </p>

              <div className="text-sm font-black text-emerald-800 dark:text-emerald-300 mb-4 flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{OFFICIAL_WHATSAPP_PHONE}</span>
              </div>

              <a
                href={`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20am%20a%20UG%20student%20inquiring%20about%20UG%20Batches!`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                id="btn-contact-wa"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 88954 91730)</span>
              </a>
            </div>

            {/* YouTube Channel Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-red-50 to-rose-100/60 dark:from-red-950/40 dark:to-red-900/30 border border-red-200 dark:border-red-800/60 text-slate-900 dark:text-slate-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                  <Youtube className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Official YouTube Channel</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Free Undergraduate Courses Streaming</p>
                </div>
              </div>

              <a
                href={OFFICIAL_YOUTUBE_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center gap-1.5"
              >
                <span>youtube.com/@STUDYCRACKEROFFICIAL</span>
                <span className="text-slate-400">→</span>
              </a>
            </div>

            {/* Email Support Card */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-[#0066FF] text-white flex items-center justify-center shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Official Email</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Academic & Institutional Inquiries</p>
                </div>
              </div>

              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="text-xs font-bold text-[#0066FF] dark:text-blue-400 hover:underline"
              >
                {OFFICIAL_EMAIL}
              </a>
            </div>
          </div>

          {/* Right Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold font-academic text-slate-900 dark:text-slate-100 mb-2">
              Send an Instant Course Purchase / Batch Inquiry
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
              Fill out this quick form to auto-generate and send your structured inquiry to our WhatsApp team.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Opening WhatsApp with your filled inquiry details...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Student Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-[#0066FF]"
                    id="input-contact-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-[#0066FF]"
                    id="input-contact-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Undergraduate Stream</label>
                  <select
                    value={stream}
                    onChange={(e) => setStream(e.target.value)}
                    className="w-full text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                    id="select-contact-stream"
                  >
                    <option>B.Sc Physics</option>
                    <option>B.Sc Chemistry</option>
                    <option>B.Sc Mathematics & Statistics</option>
                    <option>B.Sc Botany & Life Sciences</option>
                    <option>B.Sc Zoology</option>
                    <option>B.Sc Computer Science / IT / BCA</option>
                    <option>B.Tech Engineering (All Branches)</option>
                    <option>Other UG Program</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Inquiry Purpose</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-[#0066FF]"
                    id="select-contact-inquiry"
                  >
                    <option>Course Purchase & Batch Admission</option>
                    <option>1-on-1 Academic Mentorship</option>
                    <option>Study Notes & PYQ Request</option>
                    <option>Virtual Lab Technical Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Question or Batch Query *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g., I want to join the fast-track UG semester batch for B.Sc 2nd semester. Please share timetable and details..."
                  className="w-full text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-[#0066FF] resize-none"
                  id="textarea-contact-message"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-contact-submit"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Submit & Connect on WhatsApp (+91 88954 91730)</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
