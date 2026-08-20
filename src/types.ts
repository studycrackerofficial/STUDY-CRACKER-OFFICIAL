export type OdishaUniversityName =
  | "Utkal University (Bhubaneswar)"
  | "Ravenshaw University (Cuttack)"
  | "Sambalpur University (Burla)"
  | "Berhampur University (Bhanja Bihar)"
  | "Fakir Mohan University (Balasore)"
  | "Maharaja Sriram Chandra Bhanja Deo (MSCBD) University (Baripada)"
  | "Rama Devi Women's University (Bhubaneswar)"
  | "Gangadhar Meher (GM) University (Sambalpur)"
  | "Khalikote Unitary University (Berhampur)"
  | "Dharanidhar University (Keonjhar)"
  | "Rajendra University (Balangir)"
  | "Vikram Dev University (Jeypore)"
  | "All Odisha State Universities (OSHEC NEP-2020 Model)";

export type NEPCourseCategory =
  | "Major Core Course (CC / Major)"
  | "Discipline Specific Elective (DSE)"
  | "Generic Elective (GE / Minor)"
  | "Skill Enhancement Course (SEC)"
  | "Ability Enhancement / Value Added (AECC / VAC)";

export interface StudyNote {
  id: string;
  title: string;
  subject: string;
  stream: string;
  semester: number;
  author: string;
  pages: number;
  downloads: number;
  rating: number;
  tags: string[];
  summary: string;
  keyTopics: string[];
  downloadUrl?: string;
  nepAligned?: boolean;
  odishaUniversity?: OdishaUniversityName;
  paperCode?: string;
  credits?: number;
  syllabusUnits?: { unitNumber: number; title: string; content: string[] }[];
}

export interface PYQuestion {
  id: string;
  year: number;
  exam: string;
  subject: string;
  stream: string;
  semester: number;
  question: string;
  marks: number;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  modelSolution: string;
  odishaUniversity?: OdishaUniversityName;
  paperCode?: string;
  questionType?: "Part-A (1 Mark / 2 Marks)" | "Part-B (Short Answer - 5 Marks)" | "Part-C (Long Derivation / Proof - 10 Marks)";
  markingScheme?: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorTitle: string;
  stream: string;
  priceType: "Free on YouTube" | "Course Purchase (Contact Us)" | "Free YouTube Masterclass" | "UG Batch (Admissions Open)" | string;
  youtubeUrl?: string;
  whatsappLink?: string;
  price?: string;
  originalPrice?: string;
  rating: number;
  studentsEnrolled: number;
  duration: string;
  totalModules: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "Beginner to Advanced" | "All UG Levels" | "All Undergraduate Students" | "All UG Levels (Admissions Open)" | string;
  description: string;
  modules: string[];
  features: string[];
  thumbnailGradient: string;
}

export type BScStreamCategory =
  | "B.Sc Physics"
  | "B.Sc Chemistry"
  | "B.Sc Mathematics & Statistics"
  | "B.Sc Botany & Life Sciences"
  | "B.Sc Zoology"
  | "B.Sc Computer Science & Electronics";

export interface VirtualLabExperiment {
  id: string;
  title: string;
  bscStream: BScStreamCategory;
  objective: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  estimatedTime: string;
  tags: string[];
  nepAligned?: boolean;
  apparatus?: string[];
  formula?: string;
  theory?: string;
  vivaQuestions?: { q: string; a: string }[];
}

export interface OdishaNEPSyllabusTrack {
  semester: number;
  stream: string;
  courseCode: string;
  courseName: string;
  category: NEPCourseCategory;
  credits: number;
  marksDistribution: { internal: number; theory: number; practical: number };
  syllabusUnits: { unit: string; title: string; topics: string }[];
  recommendedBooks: string[];
}

export interface StudentReview {
  id: string;
  name: string;
  college: string;
  stream: string;
  year: string;
  rating: number;
  date: string;
  category: "Study Notes" | "AI Sakha" | "Virtual Lab" | "Mentorship" | "General";
  comment: string;
  verifiedStudent: boolean;
}

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  rating: number;
  sessionsCompleted: number;
  bio: string;
  availableDays: string[];
}

