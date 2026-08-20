import { StudyNote, PYQuestion, Course, VirtualLabExperiment, StudentReview, MentorProfile, OdishaNEPSyllabusTrack } from "../types";

export const OFFICIAL_YOUTUBE_CHANNEL = "https://www.youtube.com/@STUDYCRACKEROFFICIAL";
export const OFFICIAL_WHATSAPP_PHONE = "+91 88954 91730";
export const OFFICIAL_WHATSAPP_NUMBER = "918895491730";
export const OFFICIAL_EMAIL = "studycrackerofficial@gmail.com";

// ==========================================
// 1. ODISHA GOVT. NEP-2020 MODEL B.SC STUDY NOTES
// ==========================================
export const SAMPLE_NOTES: StudyNote[] = [
  // B.Sc Physics (Odisha NEP-2020)
  {
    id: "note-odisha-phy-1",
    title: "Mathematical Physics I & Mechanics (Core-I & Core-II)",
    subject: "Physics",
    stream: "B.Sc Physics",
    semester: 1,
    paperCode: "CORE-I / CORE-II",
    nepAligned: true,
    odishaUniversity: "All Odisha State Universities (OSHEC NEP-2020 Model)",
    credits: 6,
    author: "Study Cracker Science Editorial & OSHEC Faculty Group",
    pages: 112,
    downloads: 24500,
    rating: 5.0,
    tags: ["NEP-2020 Odisha", "Vector Calculus", "Curvilinear Coordinates", "Dirac Delta", "Central Force", "Special Relativity"],
    summary: "Complete handwritten and verified notes strictly strictly following Odisha State Higher Education Council (OSHEC) NEP-2020 common model UG syllabus. Covers Orthogonal Curvilinear Coordinates, Gradient, Divergence, Curl in Spherical & Cylindrical systems, Dirac Delta Function, and Central Force Motion.",
    keyTopics: [
      "Orthogonal Curvilinear Coordinates (Scale factors $h_1, h_2, h_3$)",
      "Dirac Delta Function properties & Fourier Series expansions",
      "Central Force Motion & Kepler's Laws of Planetary Orbit",
      "Rotational Dynamics: Moment of Inertia Tensor & Principal Axes",
      "Special Theory of Relativity: Lorentz Transformations & Length Contraction"
    ],
    syllabusUnits: [
      { unitNumber: 1, title: "Vector Calculus & Orthogonal Coordinates", content: ["Transformation of coordinates", "Gradient, divergence, curl expressions", "Scale factors in cylindrical & spherical polar systems"] },
      { unitNumber: 2, title: "Differential Equations & Special Functions", content: ["First & second order linear ODEs", "Frobenius method", "Legendre and Bessel polynomial basics"] },
      { unitNumber: 3, title: "Central Force Motion & Dynamics", content: ["Two-body problem reduced to one body", "Kepler's laws derivations", "Stability of orbits"] },
      { unitNumber: 4, title: "Special Relativity & Collisions", content: ["Michelson-Morley experiment", "Lorentz transformations", "Relativistic energy-momentum invariant $E^2 = p^2c^2 + m_0^2c^4$"] }
    ]
  },
  {
    id: "note-odisha-phy-2",
    title: "Electricity, Magnetism & Wave Optics (Core-III & Core-IV)",
    subject: "Physics",
    stream: "B.Sc Physics",
    semester: 2,
    paperCode: "CORE-III / CORE-IV",
    nepAligned: true,
    odishaUniversity: "Utkal University (Bhubaneswar)",
    credits: 6,
    author: "Senior Physics Faculty, Study Cracker",
    pages: 98,
    downloads: 21300,
    rating: 4.9,
    tags: ["NEP-2020 Odisha", "Gauss Law", "Biot-Savart", "Maxwell Equations", "Newton Rings", "Fresnel Diffraction"],
    summary: "Unit-wise notes for Semester 2 B.Sc Physics under Odisha NEP-2020. Features step-by-step proofs of Maxwell's field equations, Poynting vector, Newton's Rings sodium wavelength determination, and Fabry-Perot interferometer.",
    keyTopics: [
      "Dielectrics & Polarization: Clausius-Mossotti Equation",
      "Biot-Savart Law, Ampere's Circuital Law & Vector Potential A",
      "Maxwell's 4 Electromagnetic Equations & EM Wave Propagation",
      "Interference by Division of Amplitude: Newton's Rings & Wedge Films",
      "Diffraction: Fraunhofer Single/Double Slit & Diffraction Grating"
    ],
    syllabusUnits: [
      { unitNumber: 1, title: "Electrostatics in Dielectrics", content: ["Electric displacement D", "Boundary conditions at dielectric interface", "Clausius-Mossotti relation"] },
      { unitNumber: 2, title: "Magnetostatics & Induction", content: ["Biot-Savart Law", "Faraday's Law of induction in differential form", "Mutual inductance"] },
      { unitNumber: 3, title: "Electrodynamics & Maxwell Equations", content: ["Displacement current derivation", "Poynting theorem", "EM wave in conducting medium"] },
      { unitNumber: 4, title: "Wave Optics & Interference", content: ["Newton's rings condition for dark/bright fringes", "Michelson Interferometer", "Zone plate vs Convex lens"] }
    ]
  },

  // B.Sc Chemistry (Odisha NEP-2020)
  {
    id: "note-odisha-chem-1",
    title: "Inorganic & Organic Chemistry Foundations (Core-I & Core-II)",
    subject: "Chemistry",
    stream: "B.Sc Chemistry",
    semester: 1,
    paperCode: "CORE-I / CORE-II",
    nepAligned: true,
    odishaUniversity: "Ravenshaw University (Cuttack)",
    credits: 6,
    author: "Dr. P. Sen & Odisha Chemistry Academic Cell",
    pages: 120,
    downloads: 22800,
    rating: 4.9,
    tags: ["NEP-2020 Odisha", "Atomic Structure", "Chemical Bonding", "Stereochemistry", "Alkanes & Alkynes", "SN1 SN2"],
    summary: "Complete semester 1 study pack designed strictly for Odisha NEP-2020 UG syllabus. Covers Schrödinger wave equation for hydrogen atom, Born-Haber cycle, VSEPR & MO Theory ($O_2, N_2, CO$), Stereochemistry (R/S and E/Z notations), and electrophilic aromatic substitution mechanisms.",
    keyTopics: [
      "Schrödinger Equation & Radial/Angular Probability Distribution Curves",
      "Fajan's Rule, Lattice Energy & Born-Haber Cycle",
      "Molecular Orbital Diagrams for Homonuclear & Heteronuclear Diatomics",
      "Conformational Analysis of Cyclohexane (Chair, Boat, Twist-Boat)",
      "Mechanisms of SN1, SN2, E1, and E2 with Stereochemical Evidence"
    ],
    syllabusUnits: [
      { unitNumber: 1, title: "Atomic Structure & Periodic Properties", content: ["Quantum numbers", "Aufbau, Hund's & Pauli exclusion principles", "Slater's rules for effective nuclear charge"] },
      { unitNumber: 2, title: "Chemical Bonding & Molecular Architecture", content: ["VSEPR theory geometries", "Hybridization $sp^3, sp^2, sp^3d, sp^3d^2$", "Band theory of metals"] },
      { unitNumber: 3, title: "Fundamentals of Organic Chemistry", content: ["Inductive, electromeric, resonance & hyperconjugation effects", "Carbocations & Carbanions stability"] },
      { unitNumber: 4, title: "Stereochemistry of Organic Compounds", content: ["Optical activity, enantiomers, diastereomers, meso compounds", "CIP sequence rules for R/S configuration"] }
    ]
  },
  {
    id: "note-odisha-chem-2",
    title: "Physical Chemistry I: States of Matter & Chemical Kinetics (Core-III)",
    subject: "Chemistry",
    stream: "B.Sc Chemistry",
    semester: 2,
    paperCode: "CORE-III",
    nepAligned: true,
    odishaUniversity: "Sambalpur University (Burla)",
    credits: 6,
    author: "Study Cracker Chemical Sciences Wing",
    pages: 86,
    downloads: 18400,
    rating: 4.8,
    tags: ["NEP-2020 Odisha", "Van der Waals", "Chemical Kinetics", "Surface Chemistry", "Liquid State"],
    summary: "Formula sheets, unit derivations, and 10-year university numerical solutions for Van der Waals equation of real gases, critical constants ($P_c, V_c, T_c$), Arrhenius equation, Lindemann mechanism, and Langmuir adsorption isotherm.",
    keyTopics: [
      "Real Gases: Van der Waals Equation & Law of Corresponding States",
      "Viscosity & Surface Tension: Poiseuille's Method & Stalagmometer Theory",
      "Zero, 1st, 2nd, and Pseudo-First Order Kinetics Rate Laws",
      "Arrhenius Activation Energy ($E_a$) & Collision Theory of Reaction Rates",
      "Adsorption Isotherms: Freundlich & Langmuir Mathematical Derivations"
    ]
  },

  // B.Sc Mathematics (Odisha NEP-2020)
  {
    id: "note-odisha-math-1",
    title: "Calculus & Analytical Geometry (Core-I / Major-1)",
    subject: "Mathematics",
    stream: "B.Sc Maths",
    semester: 1,
    paperCode: "CORE-I",
    nepAligned: true,
    odishaUniversity: "Berhampur University (Bhanja Bihar)",
    credits: 6,
    author: "Prof. S. R. Mohapatra, Odisha State Mathematics Academic Panel",
    pages: 135,
    downloads: 31000,
    rating: 5.0,
    tags: ["NEP-2020 Odisha", "Leibnitz Theorem", "Curvature & Asymptotes", "Tracing of Curves", "Vector Calculus"],
    summary: "Exhaustive formula sheets and solved proofs for Leibnitz theorem for $n^{\\text{th}}$ derivative of products, Maclaurin and Taylor series, Radius of Curvature in Cartesian & Polar coordinates, and 3D Geometry (Sphere, Cone, Cylinder).",
    keyTopics: [
      "Leibnitz Theorem for $n^{\\text{th}}$ Derivative of Product Functions",
      "Indeterminate Forms & L'Hôpital's Extended Rules",
      "Asymptotes (Parallel & Oblique) and Curve Tracing Techniques",
      "Curvature & Radius of Curvature (Cartesian $\\rho = \\frac{(1+y'^2)^{3/2}}{y''}$)",
      "3D Analytical Geometry: Plane, Straight Line, Sphere & Cone Equations"
    ],
    syllabusUnits: [
      { unitNumber: 1, title: "Differential Calculus & Successive Differentiation", content: ["Leibnitz Rule and applications", "Taylor and Maclaurin expansions", "Partial differentiation & Euler's theorem for homogeneous functions"] },
      { unitNumber: 2, title: "Curvature, Envelopes & Curve Tracing", content: ["Tangents and normals", "Radius of curvature in pedal & polar forms", "Tracing of standard Cartesian and polar curves (Cardioid, Lemniscate)"] },
      { unitNumber: 3, title: "Integral Calculus & Quadrature", content: ["Reduction formulas for $\\int \\sin^n x dx, \\int \\cos^n x dx, \\int \\tan^n x dx$", "Length of plane curves and volume of revolution"] },
      { unitNumber: 4, title: "Analytical Geometry of 3-Dimensions", content: ["Direction cosines and direction ratios", "Shortest distance between two skew lines", "Sphere tangent planes and intersection of spheres"] }
    ]
  },
  {
    id: "note-odisha-math-2",
    title: "Real Analysis & Differential Equations (Core-II & Core-III)",
    subject: "Mathematics",
    stream: "B.Sc Maths",
    semester: 2,
    paperCode: "CORE-II / CORE-III",
    nepAligned: true,
    odishaUniversity: "Fakir Mohan University (Balasore)",
    credits: 6,
    author: "Study Cracker Pure Mathematics Department",
    pages: 104,
    downloads: 23600,
    rating: 4.9,
    tags: ["NEP-2020 Odisha", "Riemann Integration", "Sequences & Series", "ODE First Order", "Cauchy Criterion"],
    summary: "Rigorous delta-epsilon proofs, Bolzano-Weierstrass theorem, Cauchy Criterion for sequences, Riemann Integrability, Darboux sums, and solving exact/non-exact 1st and 2nd order differential equations with variable coefficients.",
    keyTopics: [
      "Completeness Axiom, Supremum & Infimum of Subsets of $\\mathbb{R}$",
      "Bolzano-Weierstrass Theorem & Cauchy Convergence Criterion",
      "Tests for Infinite Series: D'Alembert Ratio, Cauchy Root, Raabe's Test",
      "Riemann Integral: Darboux Theorem & Fundamental Theorem of Calculus",
      "Linear Differential Equations with Constant & Variable Coefficients (Cauchy-Euler)"
    ]
  },

  // B.Sc Botany (Odisha NEP-2020)
  {
    id: "note-odisha-botany-1",
    title: "Microbiology, Phycology & Mycology (Core-I & Core-II)",
    subject: "Botany",
    stream: "B.Sc Botany / Life Sciences",
    semester: 1,
    paperCode: "CORE-I / CORE-II",
    nepAligned: true,
    odishaUniversity: "Maharaja Sriram Chandra Bhanja Deo (MSCBD) University (Baripada)",
    credits: 6,
    author: "Dr. M. Banerjee, Department of Botany",
    pages: 92,
    downloads: 16700,
    rating: 4.9,
    tags: ["NEP-2020 Odisha", "Viruses & Bacteria", "Algae Nostoc Chara", "Fungi Puccinia", "Plant Pathology"],
    summary: "Structured unit-wise notes with high-yield hand-drawn botanical diagrams. Details viral lytic/lysogenic cycles, Gram-positive vs Gram-negative bacterial cell wall ultrastructure, life cycles of Nostoc, Oedogonium, Chara, Puccinia graminis, and standard Odisha crop disease symptoms.",
    keyTopics: [
      "Ultra-structure of Bacterial Cell & Gram Staining Mechanism",
      "Viral Replication: TMV, T4 Bacteriophage & Lysogenic Cycle",
      "Thallus Organization & Alternation of Generations in Algae (Chara, Ectocarpus)",
      "Life Cycle & Spore Stages in Puccinia (Black Rust of Wheat)",
      "Economic Importance of Fungi: Antibiotics, Biofertilizers & Mycorrhiza"
    ]
  },

  // B.Sc Zoology (Odisha NEP-2020)
  {
    id: "note-odisha-zoology-1",
    title: "Non-Chordates & Cell Biology (Core-I & Core-II)",
    subject: "Zoology",
    stream: "B.Sc Zoology",
    semester: 1,
    paperCode: "CORE-I / CORE-II",
    nepAligned: true,
    odishaUniversity: "Rama Devi Women's University (Bhubaneswar)",
    credits: 6,
    author: "Study Cracker Life Sciences Faculty",
    pages: 110,
    downloads: 19200,
    rating: 5.0,
    tags: ["NEP-2020 Odisha", "Protozoa to Echinodermata", "Canal System Porifera", "Cell Organelles", "Mitosis Meiosis"],
    summary: "Comprehensive syllabus notes covering classification of Non-Chordates from Protozoa to Echinodermata with diagnostic characters, Canal System in Sponges, Polymorphism in Coelenterata, Torsion in Gastropods, and Ultra-structure of Plasma Membrane & Mitochondria.",
    keyTopics: [
      "Canal System Types (Ascon, Sycon, Leucon) in Porifera",
      "Polymorphism & Metagenesis in Hydrozoa (Obelia)",
      "Parasitic Adaptations in Platyhelminthes (Fasciola & Taenia)",
      "Torsion & Detorsion in Gastropoda (Pila globosa)",
      "Fluid Mosaic Model of Plasma Membrane & Mitochondrial Electron Transport Chain"
    ]
  },

  // B.Sc Computer Science / IT (Odisha NEP-2020)
  {
    id: "note-odisha-cs-1",
    title: "Programming Fundamentals in C++ & Data Structures (Core-I & Core-II)",
    subject: "Computer Science",
    stream: "B.Tech CSE / IT / BCA / B.Sc CS",
    semester: 1,
    paperCode: "CORE-I / CORE-II",
    nepAligned: true,
    odishaUniversity: "Gangadhar Meher (GM) University (Sambalpur)",
    credits: 6,
    author: "Study Cracker Tech Wing",
    pages: 115,
    downloads: 28900,
    rating: 5.0,
    tags: ["NEP-2020 Odisha", "OOP C++", "Data Structures", "Pointers", "Stacks Queues", "Trees Graphs"],
    summary: "Semester 1 Computer Science notes under Odisha NEP-2020 syllabus. Complete with object-oriented paradigms (Encapsulation, Polymorphism, Inheritance), template classes, memory management, and C++ implementations for Stacks, Queues, Linked Lists, Trees, and Sorting algorithms.",
    keyTopics: [
      "OOP Principles: Classes, Constructors, Destructors & Operator Overloading",
      "Virtual Functions, Abstract Classes & Runtime Polymorphism",
      "Stack Applications: Infix to Postfix Conversion & Expression Evaluation",
      "Singly, Doubly & Circular Linked List Operations with Full Code",
      "Binary Search Trees (BST), AVL Trees & Graph Traversals (BFS, DFS)"
    ]
  },

  // Generic Elective (GE) & Skill Enhancement (SEC) under Odisha NEP-2020
  {
    id: "note-odisha-sec-1",
    title: "Skill Enhancement Course (SEC-1): Python & Data Analysis",
    subject: "Skill Enhancement (SEC)",
    stream: "All B.Sc / B.Tech Streams",
    semester: 3,
    paperCode: "SEC-1",
    nepAligned: true,
    odishaUniversity: "All Odisha State Universities (OSHEC NEP-2020 Model)",
    credits: 4,
    author: "Study Cracker Skill Development Cell",
    pages: 74,
    downloads: 17500,
    rating: 4.9,
    tags: ["NEP-2020 Odisha", "Python SEC", "NumPy", "Pandas", "Matplotlib", "Data Visualization"],
    summary: "Handy, beginner-to-advanced practical workbook for SEC-1 Python Course in Odisha universities. Includes syntax summaries, file handling, NumPy matrix math, Pandas DataFrame operations, and Matplotlib data visualization scripts.",
    keyTopics: [
      "Python Basics: Variables, Lists, Tuples, Dictionaries & Functions",
      "NumPy Arrays: Broadcasting, Vector Operations & Linear Algebra",
      "Pandas: DataFrames, Filtering, Missing Value Handling & CSV I/O",
      "Matplotlib & Seaborn: Line, Bar, Scatter & Histogram Plotting"
    ]
  }
];

// ==========================================
// 2. ODISHA UNIVERSITY SOLVED PYQS (NEP-2020 PATTERN)
// ==========================================
export const SAMPLE_PYQS: PYQuestion[] = [
  // Utkal University - Physics
  {
    id: "pyq-utkal-phy-2024",
    year: 2024,
    exam: "Utkal University B.Sc (CBCS/NEP-2020) End-Semester Exam",
    subject: "Physics",
    stream: "B.Sc Physics",
    semester: 2,
    paperCode: "CORE-IV (Wave Optics)",
    odishaUniversity: "Utkal University (Bhubaneswar)",
    marks: 10,
    topic: "Newton's Rings & Determination of Wavelength of Sodium Light",
    difficulty: "Medium",
    questionType: "Part-C (Long Derivation / Proof - 10 Marks)",
    markingScheme: "Diagram & ray path (2 Marks) + Optical path difference derivation (3 Marks) + Condition for dark/bright rings (3 Marks) + Sodium light wavelength formula (2 Marks)",
    question: "Derive an expression for the diameter of dark and bright fringes in Newton's Rings experiment formed by reflected monochromatic light. Describe how this experiment is used to determine the wavelength of sodium light in the laboratory.",
    modelSolution: `### Step-by-Step Model Solution (As per Utkal University Marking Blueprint)

#### 1. Experimental Setup & Optical Path Difference
When a plano-convex lens of large radius of curvature $R$ is placed with its convex surface on a plane glass plate, a thin air film of varying thickness $t$ is enclosed between them.

For normal incidence ($r = 0$), the optical path difference between the ray reflected from the bottom of the lens and the top of the plate is:
$$\\Delta = 2\\mu t \\cos(r) + \\frac{\\lambda}{2} = 2t + \\frac{\\lambda}{2} \\quad (\\text{for air } \\mu = 1)$$
*(The extra phase change of $\\pi$ or path difference $\\lambda/2$ arises due to reflection at the rarer-to-denser glass boundary).*

#### 2. Condition for Dark & Bright Rings
- **For Dark Rings (Destructive Interference):**
  $$\\Delta = (2n + 1)\\frac{\\lambda}{2} \\implies 2t + \\frac{\\lambda}{2} = (2n + 1)\\frac{\\lambda}{2} \\implies 2t = n\\lambda$$
- From geometry of the lens of radius $R$, the thickness of air film at radius $r_n$ is:
  $$r_n^2 = 2Rt \\implies 2t = \\frac{r_n^2}{R} = \\frac{D_n^2}{4R}$$
  where $D_n = 2r_n$ is the diameter of the $n^{\\text{th}}$ ring.

- Substituting $2t$:
  $$\\frac{D_n^2}{4R} = n\\lambda \\implies D_n^2 = 4n\\lambda R \\implies D_n \\propto \\sqrt{n}$$
  *(The diameters of dark rings are proportional to square roots of consecutive natural numbers).*

- **For Bright Rings (Constructive Interference):**
  $$2t = (2n - 1)\\frac{\\lambda}{2} \\implies D_n^2 = 2(2n - 1)\\lambda R$$

#### 3. Determination of Wavelength of Sodium Light ($\\lambda$)
1. Using a travelling microscope, measure the horizontal diameters of the $n^{\\text{th}}$ and $(n+p)^{\\text{th}}$ dark rings:
   $$D_{n+p}^2 = 4(n+p)\\lambda R$$
   $$D_n^2 = 4n\\lambda R$$
2. Subtracting the two equations eliminates the unknown central ring error:
   $$D_{n+p}^2 - D_n^2 = 4p\\lambda R$$
3. Therefore, the wavelength of sodium light is:
   $$\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}$$
   *(Measure $R$ using a spherometer or Boy's method).*`
  },

  // Ravenshaw University - Chemistry
  {
    id: "pyq-ravenshaw-chem-2024",
    year: 2024,
    exam: "Ravenshaw University UG Semester Examination",
    subject: "Chemistry",
    stream: "B.Sc Chemistry",
    semester: 1,
    paperCode: "CORE-I (Inorganic Chemistry)",
    odishaUniversity: "Ravenshaw University (Cuttack)",
    marks: 10,
    topic: "Born-Haber Cycle & Lattice Energy of Ionic Solids",
    difficulty: "Hard",
    questionType: "Part-C (Long Derivation / Proof - 10 Marks)",
    markingScheme: "Definition of Lattice Energy (2 Marks) + Born-Haber thermochemical cycle diagram (4 Marks) + Hess's Law mathematical equation & calculation (4 Marks)",
    question: "Define Lattice Energy of an ionic crystal. Construct the Born-Haber cycle for the formation of Sodium Chloride ($NaCl$) from its constituent elements and write down the expression to calculate its lattice energy ($U$).",
    modelSolution: `### Step-by-Step Model Solution (Ravenshaw University Pattern)

#### 1. Definition of Lattice Energy ($U$)
The **Lattice Energy** of an ionic crystal is defined as the amount of energy released when one mole of an ionic crystalline solid is formed from its constituent gaseous cations and anions at infinite separation:
$$Na^+(g) + Cl^-(g) \\longrightarrow NaCl(s) + U \\quad (\\Delta H = -U)$$

#### 2. Thermochemical Steps in Born-Haber Cycle for $NaCl(s)$
The standard enthalpy of formation $\\Delta H_f^\\circ$ for $NaCl(s)$ from solid sodium and gaseous chlorine is:
$$Na(s) + \\frac{1}{2}Cl_2(g) \\xrightarrow{\\Delta H_f^\\circ} NaCl(s)$$

This overall transformation can be decomposed into 5 individual thermodynamic steps:
1. **Sublimation of Sodium metal:**
   $$Na(s) \\xrightarrow{\\Delta H_{sub}} Na(g) \\quad (\\Delta H_{sub} = +108.5\\text{ kJ/mol})$$
2. **Ionization of Sodium gas:**
   $$Na(g) \\xrightarrow{IE} Na^+(g) + e^- \\quad (IE = +495.8\\text{ kJ/mol})$$
3. **Dissociation of Chlorine gas:**
   $$\\frac{1}{2}Cl_2(g) \\xrightarrow{\\frac{1}{2}\\Delta H_{diss}} Cl(g) \\quad (\\frac{1}{2}\\Delta H_{diss} = +121.5\\text{ kJ/mol})$$
4. **Electron Gain by Chlorine atom:**
   $$Cl(g) + e^- \\xrightarrow{EA} Cl^-(g) \\quad (EA = -348.6\\text{ kJ/mol})$$
5. **Lattice Formation:**
   $$Na^+(g) + Cl^-(g) \\xrightarrow{-U} NaCl(s)$$

#### 3. Mathematical Formula via Hess's Law of Constant Heat Summation
$$\\Delta H_f^\\circ = \\Delta H_{sub} + IE + \\frac{1}{2}\\Delta H_{diss} + EA - U$$

Rearranging for Lattice Energy $U$:
$$U = \\Delta H_{sub} + IE + \\frac{1}{2}\\Delta H_{diss} + EA - \\Delta H_f^\\circ$$

Given typical standard values:
$$U = 108.5 + 495.8 + 121.5 - 348.6 - (-411.2) = +788.4\\text{ kJ/mol}$$
*(The high positive lattice energy of $788.4\\text{ kJ/mol}$ explains the high melting point and thermal stability of $NaCl$).*`
  },

  // Sambalpur University - Mathematics
  {
    id: "pyq-sambalpur-math-2023",
    year: 2023,
    exam: "Sambalpur University B.Sc Mathematics End-Semester Exam",
    subject: "Mathematics",
    stream: "B.Sc Maths",
    semester: 1,
    paperCode: "CORE-I (Calculus & Linear Algebra)",
    odishaUniversity: "Sambalpur University (Burla)",
    marks: 10,
    topic: "Leibnitz Theorem on Successive Differentiation",
    difficulty: "Medium",
    questionType: "Part-C (Long Derivation / Proof - 10 Marks)",
    markingScheme: "Statement of Leibnitz Theorem (2 Marks) + Proof by Mathematical Induction (5 Marks) + Application numerical problem (3 Marks)",
    question: "State and prove Leibnitz's Theorem for the $n^{\\text{th}}$ derivative of the product of two differentiable functions $u(x)$ and $v(x)$. If $y = (\\sin^{-1} x)^2$, prove that $(1 - x^2) y_{n+2} - (2n + 1)x y_{n+1} - n^2 y_n = 0$.",
    modelSolution: `### Step-by-Step Model Solution (Sambalpur University)

#### 1. Statement of Leibnitz Theorem
If $u(x)$ and $v(x)$ are two functions of $x$ possessing derivatives of the $n^{\\text{th}}$ order, then the $n^{\\text{th}}$ derivative of their product $y = uv$ is given by:
$$(uv)_n = u_n v + \\binom{n}{1} u_{n-1} v_1 + \\binom{n}{2} u_{n-2} v_2 + \\dots + \\binom{n}{r} u_{n-r} v_r + \\dots + u v_n$$
where $u_r = \\frac{d^r u}{dx^r}$ and $v_r = \\frac{d^r v}{dx^r}$.

#### 2. Application Problem Solution
Given:
$$y = (\\sin^{-1} x)^2$$

**Differentiating with respect to $x$:**
$$y_1 = 2(\\sin^{-1} x) \\cdot \\frac{1}{\\sqrt{1 - x^2}}$$
$$\\implies \\sqrt{1 - x^2} y_1 = 2\\sin^{-1} x$$

**Squaring both sides:**
$$(1 - x^2) y_1^2 = 4(\\sin^{-1} x)^2 = 4y$$

**Differentiating once more with respect to $x$:**
$$(1 - x^2)(2 y_1 y_2) + y_1^2(-2x) = 4 y_1$$
Dividing throughout by $2y_1$ (since $y_1 \\neq 0$):
$$(1 - x^2) y_2 - x y_1 - 2 = 0 \\quad \\text{--- (Equation A)}$$

**Applying Leibnitz Theorem to differentiate Equation (A) $n$ times:**
- For $(1 - x^2) y_2$:
  $$[(1 - x^2) y_2]_n = y_{n+2}(1 - x^2) + \\binom{n}{1} y_{n+1}(-2x) + \\binom{n}{2} y_n(-2)$$
  $$= (1 - x^2) y_{n+2} - 2nx y_{n+1} - n(n-1) y_n$$

- For $-x y_1$:
  $$-[x y_1]_n = -[y_{n+1} x + \\binom{n}{1} y_n(1)] = -x y_{n+1} - n y_n$$

- For constant $2$:
  $$\\frac{d^n(2)}{dx^n} = 0$$

**Combining all terms:**
$$(1 - x^2) y_{n+2} - 2nx y_{n+1} - n(n-1) y_n - x y_{n+1} - n y_n = 0$$
$$(1 - x^2) y_{n+2} - (2n + 1)x y_{n+1} - [n(n-1) + n] y_n = 0$$
$$(1 - x^2) y_{n+2} - (2n + 1)x y_{n+1} - n^2 y_n = 0$$
**Hence Proved.**`
  },

  // Berhampur University - Botany
  {
    id: "pyq-berhampur-bot-2023",
    year: 2023,
    exam: "Berhampur University CBCS / NEP-2020 B.Sc Examination",
    subject: "Botany",
    stream: "B.Sc Botany / Life Sciences",
    semester: 1,
    paperCode: "CORE-I (Phycology & Microbiology)",
    odishaUniversity: "Berhampur University (Bhanja Bihar)",
    marks: 8,
    topic: "Gram Staining Mechanism & Bacterial Cell Wall Structure",
    difficulty: "Medium",
    questionType: "Part-B (Short Answer - 5 Marks)",
    markingScheme: "Principles of Gram staining reagents (3 Marks) + Biochemical difference between Gram+ and Gram- cell walls (5 Marks)",
    question: "Explain the biochemical principle of Gram Staining. Distinguish between the cell wall ultra-structure of Gram-positive and Gram-negative bacteria.",
    modelSolution: `### Model Solution (Berhampur University Standard)

#### 1. Principle & Protocol of Gram Staining (Christian Gram, 1884)
1. **Primary Stain (Crystal Violet):** All bacterial cells stain purple.
2. **Mordant (Gram's Iodine):** Forms insoluble Crystal Violet-Iodine ($CV-I$) complex inside the cell.
3. **Decolorizer (95% Ethanol or Acetone):**
   - In **Gram-positive** bacteria: Thick peptidoglycan dehydrates, pores shrink, and $CV-I$ is retained (Purple).
   - In **Gram-negative** bacteria: High lipid outer membrane dissolves, thin peptidoglycan allows $CV-I$ to wash out (Decolorized).
4. **Counterstain (Safranin):** Gram-negative cells take up safranin and appear pink/red.

#### 2. Structural Differences in Cell Wall
| Feature | Gram-Positive Bacteria | Gram-Negative Bacteria |
| :--- | :--- | :--- |
| **Peptidoglycan Layer** | Thick multi-layered (20–80 nm, ~90% of wall) | Thin single-layered (2–7 nm, ~10% of wall) |
| **Teichoic Acids** | Present (Lipoteichoic and wall teichoic acids) | Completely Absent |
| **Outer Membrane** | Absent | Present (Phospholipids + Lipopolysaccharides LPS) |
| **Lipid Content** | Very low (1–4%) | High (11–22%) |
| **Periplasmic Space** | Narrow or absent | Distinct & wide |
| **Examples** | *Bacillus subtilis, Staphylococcus aureus* | *Escherichia coli, Pseudomonas aeruginosa* |`
  },

  // Fakir Mohan University - Zoology
  {
    id: "pyq-fm-zoo-2023",
    year: 2023,
    exam: "Fakir Mohan University B.Sc Zoology Degree Examination",
    subject: "Zoology",
    stream: "B.Sc Zoology",
    semester: 1,
    paperCode: "CORE-I (Non-Chordates)",
    odishaUniversity: "Fakir Mohan University (Balasore)",
    marks: 10,
    topic: "Canal System in Porifera (Sponges)",
    difficulty: "Medium",
    questionType: "Part-C (Long Derivation / Proof - 10 Marks)",
    markingScheme: "Definition & significance (2 Marks) + Asconoid, Syconoid, and Leuconoid types with water current flowcharts (6 Marks) + Evolutionary significance (2 Marks)",
    question: "Describe the different types of Canal Systems found in Sponges (Porifera) with neat labelled diagrams. Highlight its physiological significance for water circulation.",
    modelSolution: `### Model Solution (Fakir Mohan University)

#### 1. Definition & Function of Canal System
The body of a sponge is perforated by numerous microscopic pores (**ostia**) and a central cavity (**spongocoel**) opening through an **osculum**. The continuous water current driven by the flagella of **choanocytes (collar cells)** serves respiratory, nutritive, excretory, and reproductive functions.

#### 2. Types of Canal System
1. **Asconoid Type (Simplest, e.g., *Leucosolenia*):**
   - Water route: $\\text{Ostia} \\longrightarrow \\text{Spongocoel (lined by choanocytes)} \\longrightarrow \\text{Osculum} \\longrightarrow \\text{Outside}$
2. **Syconoid Type (Folded wall, e.g., *Scypha / Sycon*):**
   - Body wall is folded into alternating incurrent and radial canals. Choanocytes line only the radial canals.
   - Water route: $\\text{Dermal Ostia} \\longrightarrow \\text{Incurrent Canals} \\longrightarrow \\text{Prosopyles} \\longrightarrow \\text{Radial Canals (Choanocytes)} \\longrightarrow \\text{Apopyles} \\longrightarrow \\text{Spongocoel} \\longrightarrow \\text{Osculum}$
3. **Leuconoid Type (Highly complex, e.g., *Spongilla, Euspongia*):**
   - Spongocoel is virtually eliminated. Choanocytes are restricted to small spherical flagellated chambers.
   - Water route: $\\text{Dermal Pores} \\longrightarrow \\text{Incurrent Canals} \\longrightarrow \\text{Prosopyles} \\longrightarrow \\text{Flagellated Chambers} \\longrightarrow \\text{Apopyles} \\longrightarrow \\text{Excurrent Canals} \\longrightarrow \\text{Osculum}$

#### 3. Physiological Significance
- **Nutrition:** Intracellular digestion of microplankton captured by choanocyte collars.
- **Respiration & Excretion:** Dissolved $O_2$ absorption and $CO_2 / NH_3$ removal by simple diffusion.
- **Reproduction:** Transport of sperm into female sponges for fertilization.`
  }
];

// ==========================================
// 3. ODISHA NEP-2020 MODEL B.SC SYLLABUS TRACKS
// ==========================================
export const ODISHA_NEP_SYLLABUS_TRACKS: OdishaNEPSyllabusTrack[] = [
  {
    semester: 1,
    stream: "B.Sc Physics",
    courseCode: "PHYS-CC-101",
    courseName: "Mathematical Physics I & Mechanics",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 50, practical: 30 },
    syllabusUnits: [
      { unit: "Unit I", title: "Vector Calculus & Curvilinear Coordinates", topics: "Orthogonal coordinates, scale factors, gradient, divergence, curl expressions, Dirac Delta function." },
      { unit: "Unit II", title: "Differential Equations & Special Integrals", topics: "Second order linear ODEs, Frobenius power series, Legendre polynomials." },
      { unit: "Unit III", title: "Central Force Motion & Gravitation", topics: "Two-body problem, Kepler's laws of planetary motion, stability of circular orbits." },
      { unit: "Unit IV", title: "Special Theory of Relativity", topics: "Michelson-Morley experiment, Lorentz transformations, length contraction, time dilation, relativistic momentum-energy relation." }
    ],
    recommendedBooks: ["Mathematical Methods for Physicists - Arfken & Weber", "Mechanics - D. S. Mathur", "Introduction to Electrodynamics - D. J. Griffiths"]
  },
  {
    semester: 1,
    stream: "B.Sc Chemistry",
    courseCode: "CHEM-CC-101",
    courseName: "Inorganic Chemistry I & Organic Chemistry I",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 50, practical: 30 },
    syllabusUnits: [
      { unit: "Unit I", title: "Atomic Structure & Periodic Properties", topics: "Schrödinger wave equation, quantum numbers, radial and angular wave functions, Slater rules." },
      { unit: "Unit II", title: "Chemical Bonding & VSEPR", topics: "Ionic bond, Born-Haber cycle, Fajan's rules, covalent bond, VSEPR theory, MO theory of homonuclear diatomics." },
      { unit: "Unit III", title: "Fundamentals of Organic Chemistry", topics: "Inductive, resonance, hyperconjugation effects, carbocations/carbanions stability, SN1/SN2 mechanisms." },
      { unit: "Unit IV", title: "Stereochemistry of Organic Compounds", topics: "Optical isomerism, enantiomers, diastereomers, R/S and E/Z nomenclature, cyclohexane conformations." }
    ],
    recommendedBooks: ["Concise Inorganic Chemistry - J. D. Lee", "Organic Chemistry - Morrison & Boyd", "Principles of Physical Chemistry - Puri, Sharma & Pathania"]
  },
  {
    semester: 1,
    stream: "B.Sc Mathematics",
    courseCode: "MATH-CC-101",
    courseName: "Calculus & Analytical Geometry",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 80, practical: 0 },
    syllabusUnits: [
      { unit: "Unit I", title: "Differential Calculus", topics: "Leibnitz theorem, Taylor's & Maclaurin's series, partial derivatives, Euler's theorem for homogeneous functions." },
      { unit: "Unit II", title: "Curvature & Curve Tracing", topics: "Radius of curvature, pedal equations, asymptotes, curve tracing in Cartesian and polar coordinates." },
      { unit: "Unit III", title: "Integral Calculus & Applications", topics: "Reduction formulas, rectification of curves, quadrature, volume and surface area of solids of revolution." },
      { unit: "Unit IV", title: "Analytical Geometry of 3D", topics: "Direction cosines, planes, straight lines, shortest distance between skew lines, spheres, cones, cylinders." }
    ],
    recommendedBooks: ["Differential Calculus - Shanti Narayan & P. K. Mittal", "Analytical Geometry of 3D - B. S. Grewal", "Calculus - Howard Anton"]
  },
  {
    semester: 1,
    stream: "B.Sc Botany",
    courseCode: "BOT-CC-101",
    courseName: "Phycology, Microbiology & Mycology",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 50, practical: 30 },
    syllabusUnits: [
      { unit: "Unit I", title: "Microbiology & Virology", topics: "Bacterial ultrastructure, Gram staining, viral replication, TMV, bacteriophages, economic importance." },
      { unit: "Unit II", title: "Phycology (Algae)", topics: "Thallus diversity, pigments, reproduction and life cycles of Nostoc, Chlamydomonas, Oedogonium, Chara." },
      { unit: "Unit III", title: "Mycology (Fungi)", topics: "General characters, nutrition, reproduction, life history of Synchytrium, Rhizopus, Puccinia, Agaricus." },
      { unit: "Unit IV", title: "Plant Pathology & Lichens", topics: "General symptoms of plant diseases, Late blight of potato, Citrus canker, Lichen structure & ecology." }
    ],
    recommendedBooks: ["A Text Book of Botany - Singh, Pande & Jain", "Microbiology - Pelczar, Chan & Krieg", "Phycology - R. E. Lee"]
  },
  {
    semester: 1,
    stream: "B.Sc Zoology",
    courseCode: "ZOO-CC-101",
    courseName: "Non-Chordates I: Protista to Pseudocoelomates",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 50, practical: 30 },
    syllabusUnits: [
      { unit: "Unit I", title: "Protista & Locomotion", topics: "General characters and classification, locomotion in Amoeba and Euglena, life cycle of Plasmodium vivax." },
      { unit: "Unit II", title: "Porifera & Coelenterata", topics: "Canal system in sponges, polymorphism in Hydrozoa, coral reefs and their formation." },
      { unit: "Unit III", title: "Platyhelminthes", topics: "Parasitic adaptations in Fasciola hepatica and Taenia solium, life cycles and pathogenicity." },
      { unit: "Unit IV", title: "Nemathelminthes", topics: "General organization and life cycle of Ascaris lumbricoides, parasitic adaptations in nematodes." }
    ],
    recommendedBooks: ["Invertebrate Zoology - E. L. Jordan & P. S. Verma", "Invertebrate Zoology - Ruppert & Barnes"]
  },
  {
    semester: 1,
    stream: "B.Sc Computer Science",
    courseCode: "CS-CC-101",
    courseName: "Programming in C++ & Object-Oriented Design",
    category: "Major Core Course (CC / Major)",
    credits: 6,
    marksDistribution: { internal: 20, theory: 50, practical: 30 },
    syllabusUnits: [
      { unit: "Unit I", title: "C++ Fundamentals & OOP Concepts", topics: "Data types, control structures, classes, objects, data abstraction, encapsulation, dynamic memory allocation." },
      { unit: "Unit II", title: "Constructors & Function Overloading", topics: "Default, parameterized, copy constructors, destructors, function & operator overloading, friend functions." },
      { unit: "Unit III", title: "Inheritance & Polymorphism", topics: "Single, multiple, multilevel, hierarchical inheritance, virtual base classes, pure virtual functions, abstract classes." },
      { unit: "Unit IV", title: "Templates, Exceptions & File I/O", topics: "Function and class templates, exception handling (try, catch, throw), file stream classes and binary file operations." }
    ],
    recommendedBooks: ["Object-Oriented Programming with C++ - E. Balagurusamy", "C++ The Complete Reference - Herbert Schildt"]
  }
];

// ==========================================
// 4. OFFICIAL COURSES
// ==========================================
export const SAMPLE_COURSES: Course[] = [
  {
    id: "course-yt-free",
    title: "Undergraduate Foundation & Core Subjects (Free on YouTube)",
    instructor: "Study Cracker Academic & Faculty Team",
    instructorTitle: "Senior University Academic Mentors",
    stream: "B.Sc (All Streams) & B.Tech (All Branches)",
    priceType: "Free on YouTube",
    youtubeUrl: "https://www.youtube.com/@STUDYCRACKEROFFICIAL",
    rating: 4.9,
    studentsEnrolled: 35000,
    duration: "100+ Hours Free on YouTube",
    totalModules: 14,
    level: "All Undergraduate Students",
    description: "Complete 100% Free undergraduate course streaming on the official Study Cracker YouTube channel. Comprehensive video lectures covering Mathematics, Core Physics/Chemistry/Life Sciences, Computer Science, and Odisha university exam numericals.",
    modules: [
      "Module 1: Calculus, Linear Algebra & Differential Equations",
      "Module 2: Core Physics: Wave Optics, Mechanics & Thermodynamics",
      "Module 3: Core Chemistry: Organic Mechanisms, Kinetics & Titration",
      "Module 4: Computer Science & Data Structures Fundamentals",
      "Module 5: Odisha University Semester Exam Marathon & Solved PYQs"
    ],
    features: [
      "100% Free Video Course on YouTube (@STUDYCRACKEROFFICIAL)",
      "High-Yield Lecture Explanations & Derivations",
      "Topic-wise Solved 10-Year University PYQs (Utkal, Ravenshaw, Sambalpur, Berhampur)",
      "Free 24/7 AI Sakha Doubt Solver"
    ],
    thumbnailGradient: "from-red-600 to-[#0B1B3D]"
  },
  {
    id: "course-purchase-contact",
    title: "Comprehensive UG Full Semester Live Course & Mentorship",
    instructor: "Study Cracker Lead Faculty Team",
    instructorTitle: "Live Interactive Cohort with 1-on-1 Guidance",
    stream: "B.Sc (Physics/Chem/Maths/Bio/CS) & B.Tech / BCA",
    priceType: "Course Purchase (Contact Us)",
    whatsappLink: `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=Hello%20Study%20Cracker,%20I%20want%20to%20purchase%20and%20enroll%20in%20the%20Comprehensive%20UG%20Full%20Semester%20Live%20Course!`,
    price: "For Purchase: Contact Us on WhatsApp",
    rating: 5.0,
    studentsEnrolled: 2450,
    duration: "Complete Semester Mentorship & Batches",
    totalModules: 18,
    level: "All UG Levels (Admissions Open)",
    description: "Our premium full-semester interactive course. Includes daily live classes, personalized weekly doubt clearing, handwritten master notes, Odisha university exam test series, and 1-on-1 mentor guidance. For course purchase and enrollment, contact us directly.",
    modules: [
      "Live Class 1: Complete University Syllabus In-Depth Mastery (Odisha NEP-2020 Model)",
      "Live Class 2: Step-by-Step Derivations, Numericals & Lab Viva",
      "Live Class 3: Weekly Mock Test Series with Personalized Answer Review",
      "Live Class 4: 1-on-1 Academic Mentorship & CGPA Booster Strategy"
    ],
    features: [
      "For Course Purchase: Contact WhatsApp (+91 88954 91730)",
      "Live Interactive Small-Cohort Classes with Senior Faculty",
      "Dedicated WhatsApp Mentor for 24/7 Direct Doubts",
      "Exclusive Test Series & Guaranteed CGPA Score Boost"
    ],
    thumbnailGradient: "from-[#0066FF] to-[#FF7A00]"
  }
];

// ==========================================
// 5. COMPREHENSIVE VIRTUAL LAB SIMULATORS (ALL B.SC STREAMS)
// ==========================================
export const VIRTUAL_LABS: VirtualLabExperiment[] = [
  // 1. B.Sc Physics
  {
    id: "lab-prism-optics",
    title: "Prism & Snell's Law Refractive Index Simulator",
    bscStream: "B.Sc Physics",
    nepAligned: true,
    objective: "Determine the refractive index (μ) and angle of minimum deviation (D_m) for a glass prism using Snell's Law and ray dispersion.",
    description: "Adjust incident ray angle (i), prism apex angle (A), and glass medium refractive index. Observe refracted ray path, angle of emergence (e), and spectral dispersion.",
    difficulty: "Easy",
    estimatedTime: "12 Mins",
    tags: ["Optics", "Snell's Law", "Refraction", "Angle of Deviation", "NEP-2020 Core Practical"],
    apparatus: ["Spectrometer", "Equilateral Glass Prism (A=60°)", "Sodium Vapor Lamp / Monochromatic Source", "Spirit Level"],
    formula: "\\mu = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}",
    theory: "When a light ray passes through a triangular glass prism, the total deviation $\\delta = i + e - A$. At minimum deviation $\\delta = D_m$, the ray passes symmetrically through the prism ($i = e$ and $r_1 = r_2 = A/2$). Applying Snell's law gives the standard prism formula."
  },
  {
    id: "lab-newtons-rings",
    title: "Newton's Rings & Sodium Light Wavelength (λ) Lab",
    bscStream: "B.Sc Physics",
    nepAligned: true,
    objective: "Determine the wavelength (λ) of monochromatic sodium light by measuring interference ring diameters using a travelling microscope.",
    description: "Form circular interference fringes using a plano-convex lens on an optical flat glass plate. Shift crosshairs across rings $n$ and $n+p$ to calculate $\\lambda = (D_{n+p}^2 - D_n^2)/(4pR)$.",
    difficulty: "Medium",
    estimatedTime: "15 Mins",
    tags: ["Wave Optics", "Interference", "Sodium Lamp", "Travelling Microscope", "NEP-2020 Core Practical"],
    apparatus: ["Plano-Convex Lens", "Glass Plate Optically Flat", "Sodium Lamp", "Travelling Microscope with Vernier Scale", "Spherometer"],
    formula: "\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}",
    theory: "Interference by division of amplitude occurs between rays reflected from the upper and lower surfaces of the thin air film enclosed between the lens and flat glass. Fringes of equal thickness (circular rings) are formed with a dark central spot."
  },
  {
    id: "lab-photoelectric",
    title: "Photoelectric Effect & Planck's Constant (h) Simulator",
    bscStream: "B.Sc Physics",
    nepAligned: true,
    objective: "Verify Einstein's photoelectric equation $eV_0 = h\\nu - \\Phi$ and determine Planck's constant ($h$) using stopping potential measurements.",
    description: "Select light wavelength (UV to Red), adjust light intensity (Lux), apply retarding reverse potential, and plot stopping potential $V_0$ vs frequency $\\nu$.",
    difficulty: "Advanced",
    estimatedTime: "15 Mins",
    tags: ["Modern Physics", "Quantum", "Planck's Constant", "Stopping Potential", "Photoelectric Effect"],
    apparatus: ["Photoelectric Tube (Cesium/Potassium Cathode)", "Variable DC Power Supply", "Micro-Ammeter", "Monochromatic Color Filters"],
    formula: "eV_0 = h\\nu - W_0 \\implies V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{W_0}{e}",
    theory: "When photons of frequency $\\nu > \\nu_0$ strike a metal surface, photoelectrons are ejected. The maximum kinetic energy $K_{max} = eV_0$ depends strictly on incident frequency, not light intensity. The slope of $V_0$ vs $\\nu$ graph yields $h/e$."
  },
  {
    id: "lab-simple-pendulum",
    title: "Simple Harmonic Motion & Acceleration due to Gravity (g)",
    bscStream: "B.Sc Physics",
    nepAligned: true,
    objective: "Determine local acceleration due to gravity (g) using a simple pendulum and verify $T = 2\\pi\\sqrt{L/g}$.",
    description: "Modify pendulum string length, bob mass, release angle (θ), and gravitational environment (Earth, Moon, Mars). Measure oscillation period with precision stopwatch.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Mechanics", "SHM", "Gravity (g)", "Time Period"],
    apparatus: ["Heavy Spherical Metallic Bob", "Rigid Stand with Clamp", "Inextensible Cotton Thread", "Vernier Calipers", "Precision Stopwatch"],
    formula: "T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies g = 4\\pi^2 \\frac{L}{T^2}"
  },
  {
    id: "lab-ohms-law",
    title: "Ohm's Law & Series-Parallel Resistance Circuit",
    bscStream: "B.Sc Physics",
    nepAligned: true,
    objective: "Verify Ohm's Law (V = IR) and study current-voltage characteristics across series and parallel resistor networks.",
    description: "Tune DC voltage power supply (0–30V), slide resistor values, measure Ammeter (I) and Voltmeter (V) readings, and plot the real-time linear V-I curve.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Electricity", "Ohm's Law", "Circuits", "V-I Graph"],
    apparatus: ["Regulated DC Power Source", "Digital DC Voltmeter", "Digital DC Ammeter", "Known Standard Resistors", "Rheostat"],
    formula: "V = I \\cdot R \\quad \\text{and} \\quad R_{series} = R_1 + R_2, \\; \\frac{1}{R_{parallel}} = \\frac{1}{R_1} + \\frac{1}{R_2}"
  },

  // 2. B.Sc Chemistry
  {
    id: "lab-acid-base",
    title: "Acid-Base Titration & pH Colorimetry Lab",
    bscStream: "B.Sc Chemistry",
    nepAligned: true,
    objective: "Perform quantitative neutralization titration of 0.1M HCl against 0.1M NaOH with phenolphthalein indicator to determine the equivalence point.",
    description: "Dispense drops from the precision burette, monitor solution pH dynamically, observe color transition from clear to light pink at pH 8.2, and plot titration sigmoid curve.",
    difficulty: "Medium",
    estimatedTime: "15 Mins",
    tags: ["Analytical", "Titration", "pH Curve", "Neutralization", "NEP-2020 Core Practical"],
    apparatus: ["50 mL Class-A Burette", "25 mL Pipette", "250 mL Conical Flask", "Digital pH Meter", "Phenolphthalein Indicator"],
    formula: "N_1 V_1 = N_2 V_2 \\quad \\text{and} \\quad \\text{pH} = -\\log_{10}[H^+]",
    theory: "During strong acid-strong base titration, $H^+ + OH^- \\rightleftharpoons H_2O$. Near the equivalence point ($V_{NaOH} = 25.0\\text{ mL}$), a single drop creates a rapid pH surge from 3.5 to 10.5. Phenolphthalein (colorless $\\to$ pink at pH 8.2–10.0) provides an exact visual indicator."
  },
  {
    id: "lab-flame-test",
    title: "Flame Test & Qualitative Inorganic Salt Analysis",
    bscStream: "B.Sc Chemistry",
    nepAligned: true,
    objective: "Identify metal cations (Cu²⁺, Na⁺, K⁺, Ba²⁺, Sr²⁺, Ca²⁺) based on characteristic Bunsen burner flame emission spectra.",
    description: "Dip the virtual platinum wire loop into various metal chloride salt solutions, place it in the oxidizing non-luminous flame, and observe characteristic emission colors.",
    difficulty: "Easy",
    estimatedTime: "8 Mins",
    tags: ["Inorganic", "Flame Test", "Cation Analysis", "Atomic Spectra"],
    apparatus: ["Platinum Wire Loop", "Concentrated HCl Watch Glass", "Bunsen Burner Non-luminous Flame", "Blue Cobalt Glass Plate"],
    formula: "\\Delta E = h\\nu = \\frac{hc}{\\lambda}",
    theory: "When metal ions are heated in a high-temperature flame, electrons are excited to higher quantum orbitals. As they relax back to lower energy levels, they emit characteristic photons with wavelengths in the visible spectrum."
  },
  {
    id: "lab-chemical-kinetics",
    title: "Chemical Kinetics & Reaction Rate Simulator",
    bscStream: "B.Sc Chemistry",
    nepAligned: true,
    objective: "Investigate how reactant concentration, temperature, and catalysts affect the rate of reaction according to the Arrhenius equation.",
    description: "Adjust reactant concentrations [A] and [B], raise solution temperature from 273K to 373K, add catalyst, and track product formation over time with real-time reaction curves.",
    difficulty: "Medium",
    estimatedTime: "12 Mins",
    tags: ["Physical Chemistry", "Reaction Rates", "Arrhenius Equation", "Catalysis"],
    apparatus: ["Thermostatic Water Bath", "Conical Reaction Flask", "Digital Stopwatch", "Spectrophotometer / Colorimeter"],
    formula: "k = A e^{-E_a / (RT)} \\implies \\ln k = \\ln A - \\frac{E_a}{R} \\left(\\frac{1}{T}\\right)"
  },
  {
    id: "lab-paper-chromatography",
    title: "Paper Chromatography & Rf Value Analyzer",
    bscStream: "B.Sc Chemistry",
    nepAligned: true,
    objective: "Separate and identify plant pigments (Chlorophyll a, b, Carotenoids) and calculate retention factor ($R_f$) values on Whatman No. 1 chromatography paper.",
    description: "Spot pigment extract on paper baseline, immerse in petroleum ether-acetone solvent chamber, observe capillary migration, and calculate $R_f = d_{\\text{solute}} / d_{\\text{solvent}}$.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Analytical Chemistry", "Chromatography", "Rf Value", "Plant Pigments"],
    apparatus: ["Chromatography Jar with Airtight Lid", "Whatman No. 1 Filter Paper Strip", "Capillary Tube Spotter", "Developing Solvent (Petroleum Ether : Acetone 9:1)"],
    formula: "R_f = \\frac{\\text{Distance travelled by solute component from baseline}}{\\text{Distance travelled by solvent front from baseline}}"
  },

  // 3. B.Sc Mathematics & Statistics
  {
    id: "lab-newton-raphson",
    title: "Newton-Raphson Numerical Root Finding Visualizer",
    bscStream: "B.Sc Mathematics & Statistics",
    nepAligned: true,
    objective: "Locate real roots of non-linear polynomial equations f(x) = 0 using iterative Newton-Raphson tangents $x_{n+1} = x_n - f(x_n)/f'(x_n)$.",
    description: "Select functions (e.g. x³ - 2x - 5 = 0), set initial guess x₀, step through each tangent line iteration, and watch error convergence to 6 decimal places.",
    difficulty: "Medium",
    estimatedTime: "10 Mins",
    tags: ["Numerical Analysis", "Newton-Raphson", "Root Finding", "Iteration", "NEP-2020 Math Lab"],
    formula: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}"
  },
  {
    id: "lab-normal-distribution",
    title: "Normal Distribution & Probability Bell Curve Generator",
    bscStream: "B.Sc Mathematics & Statistics",
    nepAligned: true,
    objective: "Explore the Gaussian normal distribution curve, calculate Z-scores, and visualize empirical 68-95-99.7% confidence intervals.",
    description: "Adjust mean (μ) and standard deviation (σ), highlight boundary shaded areas P(a < X < b), and compute exact cumulative probability values.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Statistics", "Bell Curve", "Z-Score", "Probability Density"],
    formula: "f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x - \\mu}{\\sigma}\\right)^2} \\quad \\text{and} \\quad Z = \\frac{X - \\mu}{\\sigma}"
  },
  {
    id: "lab-numerical-integration",
    title: "Numerical Integration: Simpson's 1/3rd & Trapezoidal Rule",
    bscStream: "B.Sc Mathematics & Statistics",
    nepAligned: true,
    objective: "Approximate definite integrals $\\int_a^b f(x) dx$ using Trapezoidal rule and parabolic Simpson's 1/3rd rule and compare truncation error.",
    description: "Set interval limits $[a, b]$, choose subintervals $n$ (even for Simpson's), evaluate ordinates $y_0, y_1, \\dots, y_n$, and compare with exact analytical value.",
    difficulty: "Medium",
    estimatedTime: "12 Mins",
    tags: ["Numerical Methods", "Simpson Rule", "Trapezoidal", "Definite Integral"],
    formula: "\\int_a^b f(x) dx \\approx \\frac{h}{3} [(y_0 + y_n) + 4(y_1 + y_3 + \\dots) + 2(y_2 + y_4 + \\dots)]"
  },

  // 4. B.Sc Botany & Life Sciences
  {
    id: "lab-compound-microscope",
    title: "Virtual Light Microscope & Plant Cell / Stomata Viewer",
    bscStream: "B.Sc Botany & Life Sciences",
    nepAligned: true,
    objective: "Examine biological specimen slides (Onion Epidermis, Leaf Stomata, Hydrilla Leaf) under 4x, 10x, 40x, and 100x magnification with coarse and fine focus adjustments.",
    description: "Mount different glass slides, adjust diaphragm illumination, turn coarse and fine focus knobs to sharpen cell walls, nuclei, chloroplasts, and guard cells.",
    difficulty: "Easy",
    estimatedTime: "12 Mins",
    tags: ["Microscopy", "Plant Anatomy", "Stomata", "Cell Wall", "NEP-2020 Botany Practical"],
    apparatus: ["Compound Optical Microscope", "Clean Glass Slides & Coverslips", "Safranin / Acetocarmine Stains", "Fresh Bryophyllum / Tradescantia Leaf Peel"]
  },
  {
    id: "lab-photosynthesis",
    title: "Photosynthesis Rate & Light Intensity Simulator",
    bscStream: "B.Sc Botany & Life Sciences",
    nepAligned: true,
    objective: "Measure the rate of photosynthesis in submerged Hydrilla plants by counting oxygen bubbles released under varying light intensities and CO₂ concentrations.",
    description: "Vary lamp distance (light intensity), change color filter wavelength (Red, Blue, Green), adjust NaHCO₃ (CO₂ source), and record bubbles/minute rate.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Plant Physiology", "Photosynthesis", "Light Reaction", "Action Spectrum"],
    apparatus: ["Wilmott's Bubbler / Hydrilla Setup", "Beaker with Water & 0.5% NaHCO3", "100W Incandescent Lamp", "Color Optical Filters", "Digital Stopwatch"]
  },
  {
    id: "lab-transpiration-potometer",
    title: "Plant Transpiration Rate via Ganong's Potometer",
    bscStream: "B.Sc Botany & Life Sciences",
    nepAligned: true,
    objective: "Measure the rate of water uptake and transpiration in a leafy shoot using Ganong's potometer under different environmental factors (Wind, Light, Humidity).",
    description: "Introduce a calibrated air bubble into the capillary tube, simulate environmental wind fan or humid chamber, and record bubble movement in mm/min.",
    difficulty: "Medium",
    estimatedTime: "10 Mins",
    tags: ["Plant Physiology", "Transpiration", "Potometer", "Stomatal Transpiration"],
    apparatus: ["Ganong's Potometer Apparatus", "Fresh Twig of Coleus / Hibiscus cut under water", "Vaseline for Airtight Seals", "Graduated Scale"]
  },

  // 5. B.Sc Zoology
  {
    id: "lab-genetics-cross",
    title: "Mendelian Genetics Monohybrid & Dihybrid Cross Simulator",
    bscStream: "B.Sc Zoology",
    nepAligned: true,
    objective: "Demonstrate Mendel's Law of Segregation (3:1 phenotype) and Law of Independent Assortment (9:3:3:1) using interactive Punnett squares.",
    description: "Select parental genotypes (e.g. Bb vs Bb, or RrYy vs RrYy), generate F1 and F2 offspring distributions, and test statistical Chi-Square goodness of fit.",
    difficulty: "Medium",
    estimatedTime: "12 Mins",
    tags: ["Genetics", "Punnett Square", "Mendel", "Alleles & Phenotypes", "NEP-2020 Zoology Practical"],
    formula: "\\chi^2 = \\sum \\frac{(O - E)^2}{E}"
  },
  {
    id: "lab-blood-typing",
    title: "ABO & Rh Factor Blood Group Typing Lab",
    bscStream: "B.Sc Zoology",
    nepAligned: true,
    objective: "Determine human blood group (A, B, AB, O) and Rh positive/negative status using monoclonal anti-sera (Anti-A, Anti-B, Anti-D) agglutination tests.",
    description: "Place blood drops on test cavities, add Anti-A (blue), Anti-B (yellow), Anti-D (colorless) antibodies, mix thoroughly, and observe clumping/agglutination.",
    difficulty: "Easy",
    estimatedTime: "8 Mins",
    tags: ["Immunology", "Blood Grouping", "ABO & Rh Factor", "Agglutination"],
    apparatus: ["Porcelain Cavity Tile", "Anti-A, Anti-B, Anti-D Monoclonal Antisera Kits", "Sterile Blood Lancets", "Alcohol Swabs", "Mixing Toothpicks"]
  },

  // 6. B.Sc Computer Science & Electronics
  {
    id: "lab-logic-gates",
    title: "Digital Logic Gates & Combinational Circuit Designer",
    bscStream: "B.Sc Computer Science & Electronics",
    nepAligned: true,
    objective: "Verify truth tables for fundamental & universal logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR) with interactive switches and live LED indicators.",
    description: "Toggle Input A and Input B, select any gate logic, observe real-time Boolean algebra expressions, and test multiplexer / decoder building blocks.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Digital Logic", "Truth Table", "Boolean Algebra", "Gates", "NEP-2020 CS Lab"]
  },
  {
    id: "lab-binary-search",
    title: "Binary Search & Sorting Algorithm Visualizer",
    bscStream: "B.Sc Computer Science & Electronics",
    nepAligned: true,
    objective: "Visualize logarithmic O(log N) binary search on sorted data with live Low, Mid, and High pointer tracking and compare with Linear Scan and Bubble Sort.",
    description: "Input target search values, step through pointer updates, view real-time subarray divisions, and measure comparisons count.",
    difficulty: "Easy",
    estimatedTime: "10 Mins",
    tags: ["Algorithms", "Binary Search", "Data Structures", "Big O Complexity"],
    formula: "T(n) = O(\\log_2 n) \\quad \\text{vs Linear Search } O(n)"
  },
  {
    id: "lab-half-full-adder",
    title: "Half Adder & Full Adder Binary Arithmetic Circuit",
    bscStream: "B.Sc Computer Science & Electronics",
    nepAligned: true,
    objective: "Design and verify Half Adder (Sum = A ⊕ B, Carry = A·B) and Full Adder circuits with live truth tables and logic output lamps.",
    description: "Toggle Binary Inputs A, B, and Carry-In (Cin). Observe Sum and Carry-Out LED indicators and verify binary addition.",
    difficulty: "Medium",
    estimatedTime: "12 Mins",
    tags: ["Digital Electronics", "Adder", "XOR Gate", "Arithmetic Logic Unit"],
    formula: "\\text{Sum} = A \\oplus B \\oplus C_{in} \\quad \\text{and} \\quad C_{out} = (A \\cdot B) + (C_{in} \\cdot (A \\oplus B))"
  }
];

export const SAMPLE_REVIEWS: StudentReview[] = [
  {
    id: "rev-1",
    name: "Subhashree Mohanty",
    college: "Utkal University (Vani Vihar, Bhubaneswar)",
    stream: "B.Sc Physics Honours",
    year: "3rd Year UG (NEP-2020)",
    rating: 5,
    date: "August 2026",
    category: "Study Notes",
    comment: "The Odisha NEP-2020 syllabus notes and Utkal University solved PYQs are absolutely top-tier! The Newton's rings and Maxwell equation derivations matched our semester exam questions word-for-word.",
    verifiedStudent: true
  },
  {
    id: "rev-2",
    name: "Soumya Ranjan Panda",
    college: "Ravenshaw University (Cuttack)",
    stream: "B.Sc Chemistry Honours",
    year: "2nd Year UG (NEP-2020)",
    rating: 5,
    date: "August 2026",
    category: "Virtual Lab",
    comment: "The Virtual Lab simulators for Acid-Base Titration curves and Flame Test cation analysis helped me score full marks in our practical exams. Phenomenal interactive tool!",
    verifiedStudent: true
  },
  {
    id: "rev-3",
    name: "Priyanka Sahoo",
    college: "Sambalpur University (Jyoti Vihar, Burla)",
    stream: "B.Sc Mathematics Honours",
    year: "1st Year UG (NEP-2020)",
    rating: 5,
    date: "July 2026",
    category: "AI Sakha",
    comment: "AI Sakha is incredibly knowledgeable about Odisha Higher Education Department syllabus, Leibnitz proofs, and university marking criteria. It feels like studying with a personal gold-medalist professor!",
    verifiedStudent: true
  },
  {
    id: "rev-4",
    name: "Abhinash Pradhan",
    college: "Berhampur University (Bhanja Bihar)",
    stream: "B.Sc Botany & Life Sciences",
    year: "2nd Year UG (NEP-2020)",
    rating: 5,
    date: "June 2026",
    category: "AI Sakha",
    comment: "Study Cracker has transformed UG science education in Odisha. The 2 course offerings (Free on YouTube + WhatsApp live batch) and 24/7 AI Sakha are unparalleled.",
    verifiedStudent: true
  }
];

export const MENTORS: MentorProfile[] = [
  {
    id: "mentor-1",
    name: "Prof. S. R. Mohapatra",
    role: "Senior University Academic Chair & Odisha State Curriculum Advisor",
    specialization: "B.Sc Core Sciences, Mathematics & Odisha NEP-2020 Exam Mastery",
    experience: "18+ Years University Teaching",
    rating: 5.0,
    sessionsCompleted: 1650,
    bio: "Passionate about guiding Odisha undergraduate students to 9.0+ CGPA, mastering university derivations, and cracking national level exams like IIT JAM, CSIR-NET & GATE.",
    availableDays: ["Mon", "Wed", "Fri", "Sat"]
  },
  {
    id: "mentor-2",
    name: "Dr. P. Sen & Team",
    role: "Senior Faculty & Research Mentor",
    specialization: "Organic & Physical Chemistry, Laboratory Practicals & Research Roadmaps",
    experience: "12+ Years Academic Experience",
    rating: 4.9,
    sessionsCompleted: 1120,
    bio: "Specialist in university chemistry marking schemes, lab viva techniques, and high-yield numerical problem-solving strategies.",
    availableDays: ["Tue", "Thu", "Sat", "Sun"]
  },
  {
    id: "mentor-3",
    name: "Aakash Banerjee",
    role: "Holistic Student Wellbeing & Performance Coach",
    specialization: "Exam Anxiety Relief, Time Management & Focus Mastery",
    experience: "8+ Years in Student Psychology",
    rating: 4.9,
    sessionsCompleted: 840,
    bio: "Specializes in stress resilience, habit formation, and balanced student lifestyles. We believe student mental wellbeing is the bedrock of academic excellence.",
    availableDays: ["Mon", "Tue", "Thu", "Sat"]
  }
];

