import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy GoogleGenAI initializer
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. AI features will run with rich academic fallback responses.");
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "Study Cracker API", timestamp: new Date().toISOString() });
});

// 2. AI Sakha — Unified All-in-One UG Problem Solver Endpoint (NEP-2020 Odisha Govt Aligned)
app.post("/api/ai-sakha", async (req, res) => {
  try {
    const { query, subject, academicLevel, mode, stream, university, semester } = req.body;
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Query is required." });
    }

    const ai = getGenAI();
    if (!ai) {
      // Fallback rich academic response if key isn't active in dev
      return res.json({
        answer: `### 🎓 Odisha NEP-2020 Model Academic & Practical Analysis

**Subject/Paper:** ${subject || "B.Sc Core Science"} | **Stream:** ${stream || "B.Sc Undergraduate"} | **University:** ${university || "Utkal / Ravenshaw / Sambalpur / Berhampur / State Universities (OSHEC Model)"}
**Student Query:** "${query}"

---

#### 1. 📖 Theoretical Foundation & Model Answer
Under the **Odisha State Higher Education Council (OSHEC) NEP-2020 Common Model UG Syllabus**:
- **Core Principle & Definition**: Clearly state the governing physical, chemical, biological, or mathematical laws with standard notations.
- **Step-by-Step Derivation / Logical Proof**:
  1. Define the system boundary, coordinates, and physical parameters.
  2. Apply fundamental governing equations (e.g., differential equations, Maxwell equations, thermodynamic cycles, Schrödinger wave formulation, or algebraic identities).
  3. Simplify terms systematically, explaining each mathematical transition.
  4. Highlight the final result with units and physical significance.

#### 2. 📝 Odisha University Semester Exam & Marking Blueprint (10 Marks / 5 Marks)
- **Part-A (1–2 Marks)**: State exact scientific definitions, SI units, and key dimensional formulas.
- **Part-B (5 Marks - Short Answer)**: Include a neat labelled diagram + 3-4 bulleted core principles + concise formula.
- **Part-C (10 Marks - Long Derivation / Solved PYQ)**: Start with diagram & ray/path chart (2 Marks) $\\to$ Optical/Mathematical derivation (5 Marks) $\\to$ Physical interpretation & limitations (3 Marks).

#### 3. 🧪 Laboratory Practical Viva Voce Questions
- **Q1:** What is the primary source of experimental error in this setup and how is it minimized?
  - *Ans:* Parallax error in optical spectrometers/microscopes is eliminated using crosshair alignment; in titrations, air bubbles in burette tips are cleared prior to zero-setting.
- **Q2:** Why are standard conditions (temperature/concentration) critical for reproducible results?
  - *Ans:* Temperature shifts alter refractive index $\\mu$, reaction rate constants $k$, and equilibrium constants $K_c$.

---
*💡 AI Sakha Tip: Study Cracker believes in trust, not in words! Ask any follow-up derivation, university question bank, or practical doubt anytime.*`,
        model: "offline-academic-fallback"
      });
    }

    const prompt = `You are "AI Sakha" (The Supreme AI Academic Mentor & Study Companion) by Study Cracker, an elite educational platform built specifically for undergraduate (UG) students (B.Sc all streams, B.Tech, BCA, B.Com, BA).
Platform Tagline: "We Believe in trust. Not in Words...!!!"

SPECIAL ACADEMIC EXPERTISE:
You are deeply knowledgeable in the **National Education Policy (NEP-2020) curriculum implemented by the Odisha Government / Odisha State Higher Education Council (OSHEC)** for Undergraduate B.Sc & B.Tech students. You have mastery of all 12 major public universities in Odisha:
1. Utkal University (Vani Vihar, Bhubaneswar)
2. Ravenshaw University (Cuttack)
3. Sambalpur University (Jyoti Vihar, Burla)
4. Berhampur University (Bhanja Bihar)
5. Fakir Mohan (FM) University (Balasore)
6. Maharaja Sriram Chandra Bhanja Deo (MSCBD) University (Baripada)
7. Rama Devi Women's University (Bhubaneswar)
8. Gangadhar Meher (GM) University (Sambalpur)
9. Khalikote Unitary University (Berhampur)
10. Dharanidhar University (Keonjhar)
11. Rajendra University (Balangir)
12. Vikram Dev University (Jeypore)

You know all course structures: Major Core (Core-1 to Core-14), Generic Electives (GE-1 to GE-4), Skill Enhancement Courses (SEC-1, SEC-2 like Python), and Discipline Specific Electives (DSE).

Student Context:
- Mode / Intent: ${mode || "Academic & Practical Problem Solver"}
- Subject / Paper: ${subject || "B.Sc Undergraduate Sciences"}
- Discipline / Stream: ${stream || "B.Sc"}
- Target University / Board: ${university || "Odisha State Universities (NEP-2020 Model)"}
- Semester / Year: ${semester ? `Semester ${semester}` : "Undergraduate"}
- Student's Question / Doubt: "${query}"

Instructions for your response:
1. **Model Academic Answer & Rigorous Derivation**: Provide clean, textbook-grade step-by-step mathematical derivations, complete code, chemical mechanisms with curly arrows explanation, or biological anatomical flowcharts. Use standard LaTeX format ($...$ for inline, $$...$$ for display equations).
2. **Odisha University Exam Scoring Strategy**: Highlight how marks are distributed in Utkal/Ravenshaw/Sambalpur/Berhampur semester exams (Part A, Part B, Part C). Tell the student exactly what external examiners look for.
3. **Virtual Lab & Viva Voce Companion**: Provide practical laboratory insights, apparatus settings, precautions, and 2-3 most frequent viva voce questions asked in Odisha college practical examinations.
4. **Actionable Summary / Key Takeaways**: Provide a bulleted recap box of all key formulas, units, and definitions.

Maintain an encouraging, authoritative, and helpful tone. Format with crisp Markdown headings, clear bullet points, and code/math blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.6,
      },
    });

    res.json({
      answer: response.text || "I have analyzed your query according to the Odisha NEP-2020 curriculum. Please review the detailed solution above.",
      model: "gemini-2.5-flash",
    });
  } catch (error: any) {
    console.error("Error in /api/ai-sakha:", error);
    res.status(500).json({
      error: "Failed to generate AI Sakha response",
      details: error?.message || "Unknown error",
    });
  }
});

// 3. AI Mentorship & Career Guidance Endpoint
app.post("/api/ai-mentorship", async (req, res) => {
  try {
    const { stream, currentYear, topic, studentMessage } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        advice: `### Personalized Mentorship Plan for ${stream || "Undergraduate Student"} (${currentYear || "Year 2"})

**Topic:** ${topic || "Academic Growth & Career Acceleration"}

#### 🎯 Strategic Milestones
1. **Semester GPA & Core Foundations:** Solidify your core departmental subjects first. High academic consistency builds strong resume credibility.
2. **Practical Skill Building & Projects:** Dedicate 4–6 hours weekly to hands-on projects, virtual labs, or internships relevant to ${stream || "your discipline"}.
3. **Placement & Higher Studies Preparation:** Start solving Previous Year Questions (PYQs) and aptitude mock tests 6 months in advance.

#### 🧘 Mental Wellbeing & Balance
Academic pressure is natural, but consistency beats cramming. Practice the Pomodoro technique (45 min focus, 10 min break), maintain regular sleep cycles, and never hesitate to reach out to mentors at Study Cracker!`,
        model: "offline-academic-fallback"
      });
    }

    const prompt = `You are the Lead Mentor at Study Cracker, dedicated to holistic undergraduate student guidance (combining academic success, career acceleration, and mental wellbeing support).
Platform Tagline: "We Believe in trust. Not in Words...!!!"

Student Details:
- Discipline / Stream: ${stream || "Undergraduate"}
- Current Academic Year: ${currentYear || "Undergraduate"}
- Focus Area: ${topic || "Career & Academics"}
- Student's Message / Query: "${studentMessage || "How should I plan my semester for maximum career growth and balanced wellbeing?"}"

Provide actionable, empathetic, inspiring, and high-impact mentorship advice tailored to their specific stream and year. Include:
1. **Direct Assessment & Encouraging Perspective**
2. **Actionable 30-60-90 Day Roadmap** (Concrete skill-building, projects, and academic focus)
3. **Industry / Placement / Higher Ed Recommendations** (Target certifications, technologies, or subjects)
4. **Mental Wellbeing & Study-Life Harmony Advice** (Practical stress-management techniques for UG students)

Format with clean Markdown headers and bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    res.json({
      advice: response.text || "Here is your customized mentorship guidance.",
      model: "gemini-3.7-flash",
    });
  } catch (error: any) {
    console.error("Error in /api/ai-mentorship:", error);
    res.status(500).json({
      error: "Failed to generate mentorship advice",
      details: error?.message || "Unknown error",
    });
  }
});

// Vite middleware & Static serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Study Cracker server running on http://localhost:${PORT}`);
  });
}

start();
