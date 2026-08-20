import React, { useState, useEffect } from "react";
import { X, Play, RotateCcw, FlaskConical, Atom, Eye, Sparkles, CheckCircle2, ChevronRight, Layers, HelpCircle, Activity, Info, BarChart3, BookOpen, Compass, Zap } from "lucide-react";
import { VIRTUAL_LABS } from "../data/mockData";
import { BScStreamCategory, VirtualLabExperiment } from "../types";

interface VirtualLabModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLabId?: string | null;
  onOpenAISakhaViva?: (topic: string) => void;
}

export const VirtualLabModal: React.FC<VirtualLabModalProps> = ({
  isOpen,
  onClose,
  initialLabId,
  onOpenAISakhaViva,
}) => {
  const [selectedStream, setSelectedStream] = useState<BScStreamCategory | "All">("All");
  const [activeLab, setActiveLab] = useState<VirtualLabExperiment>(VIRTUAL_LABS[0]);
  const [activeTab, setActiveTab] = useState<"simulator" | "theory" | "viva">("simulator");

  // Stream Categories list
  const streamCategories: (BScStreamCategory | "All")[] = [
    "All",
    "B.Sc Physics",
    "B.Sc Chemistry",
    "B.Sc Mathematics & Statistics",
    "B.Sc Botany & Life Sciences",
    "B.Sc Zoology",
    "B.Sc Computer Science & Electronics"
  ];

  // 1. Physics - Prism State
  const [prismAngleI, setPrismAngleI] = useState<number>(45);
  const [prismMu, setPrismMu] = useState<number>(1.52);
  const prismApex = 60;

  // 2. Physics - Newton's Rings State
  const [ringN, setRingN] = useState<number>(5);
  const [ringP, setRingP] = useState<number>(10);
  const [ringR, setRingR] = useState<number>(100); // cm radius of curvature
  const [crosshairPos, setCrosshairPos] = useState<number>(0);

  // 3. Physics - Photoelectric Effect State
  const [peWavelength, setPeWavelength] = useState<number>(380); // nm
  const [peIntensity, setPeIntensity] = useState<number>(60); // %
  const [peReverseVoltage, setPeReverseVoltage] = useState<number>(0.5); // V

  // 4. Physics - Pendulum State
  const [pendulumLength, setPendulumLength] = useState<number>(1.0); // meters
  const [pendulumGravity, setPendulumGravity] = useState<number>(9.81); // m/s^2

  // 5. Physics - Ohm's Law State
  const [ohmVoltage, setOhmVoltage] = useState<number>(12); // Volts
  const [ohmResistance, setOhmResistance] = useState<number>(20); // Ohms

  // 6. Chemistry - Titration State
  const [titrantAdded, setTitrantAdded] = useState<number>(0); // ml of 0.1M NaOH
  const [titrationIndicator, setTitrationIndicator] = useState<"phenolphthalein" | "methyl-orange">("phenolphthalein");

  // 7. Chemistry - Flame Test State
  const [selectedSalt, setSelectedSalt] = useState<string>("Copper (Cu²⁺)");

  // 8. Chemistry - Chemical Kinetics State
  const [kineticsTemp, setKineticsTemp] = useState<number>(298); // K
  const [kineticsConc, setKineticsConc] = useState<number>(1.0); // M
  const [hasCatalyst, setHasCatalyst] = useState<boolean>(false);

  // 9. Chemistry - Paper Chromatography State
  const [solventTime, setSolventTime] = useState<number>(15); // mins

  // 10. Botany - Microscope State
  const [microscopeZoom, setMicroscopeZoom] = useState<number>(10);
  const [microscopeFocus, setMicroscopeFocus] = useState<number>(50); // 50 is sharp
  const [microscopeSlide, setMicroscopeSlide] = useState<string>("Leaf Stomata");

  // 11. Botany - Photosynthesis State
  const [lightDistance, setLightDistance] = useState<number>(20); // cm
  const [lightFilter, setLightFilter] = useState<"White" | "Red" | "Blue" | "Green">("White");

  // 12. Zoology - Genetics Punnett State
  const [parent1Gene, setParent1Gene] = useState<"Bb" | "BB" | "bb">("Bb");
  const [parent2Gene, setParent2Gene] = useState<"Bb" | "BB" | "bb">("Bb");

  // 13. Zoology - Blood Typing State
  const [selectedBloodSample, setSelectedBloodSample] = useState<"O+" | "A+" | "B+" | "AB+" | "A-" | "B-" | "O-">("B+");

  // 14. CS / Electronics - Logic Gates State
  const [gateType, setGateType] = useState<"AND" | "OR" | "NAND" | "NOR" | "XOR" | "NOT">("AND");
  const [inputA, setInputA] = useState<boolean>(true);
  const [inputB, setInputB] = useState<boolean>(false);

  // 15. CS - Binary Search State
  const [searchTarget, setSearchTarget] = useState<number>(42);
  const [searchStep, setSearchStep] = useState<number>(0);
  const sortedArray = [12, 18, 24, 31, 42, 55, 68, 77, 89, 94, 105];

  // 16. Maths - Newton Raphson State
  const [nrGuess, setNrGuess] = useState<number>(2.0);

  // 17. Maths - Normal Distribution State
  const [ndMean, setNdMean] = useState<number>(50);
  const [ndStdDev, setNdStdDev] = useState<number>(10);

  useEffect(() => {
    if (initialLabId) {
      const found = VIRTUAL_LABS.find((l) => l.id === initialLabId);
      if (found) {
        setActiveLab(found);
        setSelectedStream(found.bscStream);
      }
    }
  }, [initialLabId]);

  if (!isOpen) return null;

  const filteredLabs = VIRTUAL_LABS.filter(
    (lab) => selectedStream === "All" || lab.bscStream === selectedStream
  );

  // Calculations:
  // Prism Deviation
  const angleRadI = (prismAngleI * Math.PI) / 180;
  const sinR1 = Math.sin(angleRadI) / prismMu;
  const angleR1 = Math.asin(Math.min(1, Math.max(-1, sinR1)));
  const angleR2 = (prismApex * Math.PI) / 180 - angleR1;
  const sinE = prismMu * Math.sin(angleR2);
  const angleE = Math.abs(sinE) <= 1 ? (Math.asin(sinE) * 180) / Math.PI : null;
  const deviation = angleE !== null ? Math.round((prismAngleI + angleE - prismApex) * 10) / 10 : 0;

  // Newton's Rings Sodium Wavelength
  const simSodiumLambda = 589.3; // nm (5.893e-5 cm)
  const diamN = 2 * Math.sqrt(ringN * (simSodiumLambda * 1e-7) * ringR); // in cm
  const diamNpP = 2 * Math.sqrt((ringN + ringP) * (simSodiumLambda * 1e-7) * ringR); // in cm
  const computedLambda = ((Math.pow(diamNpP, 2) - Math.pow(diamN, 2)) / (4 * ringP * ringR)) * 1e7;

  // Photoelectric Stopping Potential
  const planckH = 6.626e-34;
  const speedC = 3e8;
  const electronE = 1.6e-19;
  const workFunctionCesium = 2.14; // eV
  const photonEnergyEv = (planckH * speedC) / (peWavelength * 1e-9 * electronE);
  const stoppingPotential = Math.max(0, photonEnergyEv - workFunctionCesium);
  const photoCurrent = stoppingPotential > peReverseVoltage ? ((peIntensity * (stoppingPotential - peReverseVoltage) * 2.5)).toFixed(1) : "0.0";

  // Pendulum Time Period
  const pendulumPeriod = (2 * Math.PI * Math.sqrt(pendulumLength / pendulumGravity)).toFixed(2);

  // Ohm's Law Current & Power
  const ohmCurrent = (ohmVoltage / ohmResistance).toFixed(2);
  const ohmPower = (ohmVoltage * parseFloat(ohmCurrent)).toFixed(2);

  // Titration pH calculation
  const calculateTitrationPH = (volNaOH: number) => {
    const vAcid = 25;
    const cAcid = 0.1;
    const cBase = 0.1;
    const totalVol = vAcid + volNaOH;
    const molesAcidInitial = (vAcid * cAcid) / 1000;
    const molesBaseAdded = (volNaOH * cBase) / 1000;

    if (molesAcidInitial > molesBaseAdded) {
      const remainingMolesH = molesAcidInitial - molesBaseAdded;
      const concH = (remainingMolesH / (totalVol / 1000));
      const ph = -Math.log10(concH);
      return Math.min(6.8, Math.max(1.0, ph)).toFixed(2);
    } else if (Math.abs(molesAcidInitial - molesBaseAdded) < 0.00001) {
      return "7.00";
    } else {
      const excessMolesOH = molesBaseAdded - molesAcidInitial;
      const concOH = (excessMolesOH / (totalVol / 1000));
      const pOH = -Math.log10(concOH);
      const ph = 14 - pOH;
      return Math.min(13.5, Math.max(7.2, ph)).toFixed(2);
    }
  };

  const currentPH = parseFloat(calculateTitrationPH(titrantAdded));
  const isPink = titrationIndicator === "phenolphthalein" ? currentPH >= 8.2 : currentPH >= 4.4;

  // Flame test colors
  const flameColors: Record<string, { color: string; rgb: string; spectrum: string }> = {
    "Copper (Cu²⁺)": { color: "Emerald Blue-Green", rgb: "#00E5A3", spectrum: "510 nm – 520 nm" },
    "Sodium (Na⁺)": { color: "Intense Golden Yellow", rgb: "#FFD000", spectrum: "589 nm (D-line)" },
    "Potassium (K⁺)": { color: "Lilac / Pale Violet", rgb: "#D896FF", spectrum: "766 nm & 404 nm" },
    "Strontium (Sr²⁺)": { color: "Deep Crimson Red", rgb: "#FF0055", spectrum: "640 nm – 680 nm" },
    "Barium (Ba²⁺)": { color: "Apple Green", rgb: "#76FF03", spectrum: "524 nm – 553 nm" },
    "Calcium (Ca²⁺)": { color: "Brick Red", rgb: "#FF5722", spectrum: "622 nm" }
  };

  // Logic Gate Output
  const computeGateOutput = () => {
    switch (gateType) {
      case "AND": return inputA && inputB;
      case "OR": return inputA || inputB;
      case "NAND": return !(inputA && inputB);
      case "NOR": return !(inputA || inputB);
      case "XOR": return inputA !== inputB;
      case "NOT": return !inputA;
    }
  };
  const gateOutput = computeGateOutput();

  // Newton-Raphson step (f(x) = x^3 - 2x - 5, f'(x) = 3x^2 - 2)
  const fX = Math.pow(nrGuess, 3) - 2 * nrGuess - 5;
  const fPrimeX = 3 * Math.pow(nrGuess, 2) - 2;
  const nextGuess = fPrimeX !== 0 ? (nrGuess - fX / fPrimeX) : nrGuess;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-6xl w-full h-[94vh] shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0B1B3D] via-[#0F2137] to-[#0047BA] text-white flex items-center justify-between border-b border-blue-900 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00C0FF]/20 border border-[#00C0FF]/40 flex items-center justify-center text-[#00C0FF] shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base md:text-lg font-bold font-academic text-white">
                  Study Cracker — B.Sc Virtual Laboratory & Viva Master
                </h2>
                <span className="bg-[#FF7A00] text-slate-950 font-black text-[10px] uppercase px-2 py-0.5 rounded">
                  NEP-2020 Odisha
                </span>
              </div>
              <p className="text-xs text-slate-300 hidden sm:block">
                Interactive real-time experiments, observation tables, and lab viva for all Odisha University B.Sc streams
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            id="btn-close-virtuallab-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stream Category Tabs Bar */}
        <div className="bg-slate-100 dark:bg-slate-950 p-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto flex items-center gap-1.5 scrollbar-none shrink-0">
          {streamCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedStream(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedStream === cat
                  ? "bg-[#0066FF] text-white shadow-xs"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Content Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Sidebar: Experiments List */}
          <div className="lg:col-span-4 border-r border-slate-200 dark:border-slate-800 overflow-y-auto p-4 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              <span>Practicals ({filteredLabs.length})</span>
              <span className="text-[#0066FF] dark:text-blue-400 font-semibold">Odisha Model UG</span>
            </div>

            {filteredLabs.map((lab) => {
              const isCurrent = activeLab.id === lab.id;
              return (
                <button
                  key={lab.id}
                  onClick={() => {
                    setActiveLab(lab);
                    setActiveTab("simulator");
                  }}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                    isCurrent
                      ? "bg-white dark:bg-slate-850 border-[#0066FF] dark:border-blue-500 shadow-md ring-2 ring-[#0066FF]/20"
                      : "bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800"
                  }`}
                  id={`btn-select-lab-${lab.id}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase text-[#0066FF] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900/50">
                      {lab.bscStream}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">{lab.estimatedTime}</span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {lab.title}
                  </h4>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {lab.objective}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Main Interactive Simulation Stage */}
          <div className="lg:col-span-8 overflow-y-auto p-4 sm:p-6 flex flex-col justify-between bg-white dark:bg-slate-900 space-y-4">
            {/* Experiment Title & Tab Controls */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-[#0066FF] dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded border border-blue-100 dark:border-blue-900/50">
                    {activeLab.bscStream} Practical
                  </span>
                  <h3 className="text-base sm:text-xl font-bold font-academic text-slate-900 dark:text-slate-100 mt-1">
                    {activeLab.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="bg-slate-100 dark:bg-slate-950 p-1 rounded-xl flex gap-1 border border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => setActiveTab("simulator")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "simulator" ? "bg-white dark:bg-slate-800 text-[#0066FF] dark:text-blue-400 shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Interactive Simulator
                    </button>
                    <button
                      onClick={() => setActiveTab("theory")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "theory" ? "bg-white dark:bg-slate-800 text-[#0066FF] dark:text-blue-400 shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Theory & Formula
                    </button>
                    <button
                      onClick={() => setActiveTab("viva")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "viva" ? "bg-white dark:bg-slate-800 text-[#0066FF] dark:text-blue-400 shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Viva Voce Q&As
                    </button>
                  </div>

                  <button
                    onClick={() => onOpenAISakhaViva?.(activeLab.title)}
                    className="px-3 py-1.5 bg-[#FF7A00]/10 hover:bg-[#FF7A00]/20 text-[#D96B00] text-xs font-bold rounded-xl border border-[#FF7A00]/30 flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    id="btn-ask-sakha-viva"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
                    <span className="hidden sm:inline">Ask AI Sakha Viva</span>
                  </button>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                <strong>Objective:</strong> {activeLab.objective}
              </p>
            </div>

            {/* TAB 1: INTERACTIVE SIMULATOR */}
            {activeTab === "simulator" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-4 sm:p-6 shadow-inner relative overflow-hidden min-h-[340px] flex flex-col justify-between">
                
                {/* 1. SIMULATOR: PRISM OPTICS */}
                {activeLab.id === "lab-prism-optics" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Angle of Incidence ($i$): <strong className="text-[#00C0FF] text-sm">{prismAngleI}°</strong></span>
                      <span>Refractive Index ($\mu$): <strong className="text-[#FFD000] text-sm">{prismMu}</strong></span>
                      <span>Deviation Angle ($\delta$): <strong className="text-[#00E5A3] text-base">{deviation}°</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
                      <svg className="w-full h-full" viewBox="0 0 500 200">
                        <polygon points="250,30 160,170 340,170" fill="#0066FF20" stroke="#00C0FF" strokeWidth="2.5" />
                        <text x="245" y="25" fill="#00C0FF" fontSize="12" fontWeight="bold">A=60°</text>
                        <line x1="60" y1="120" x2="200" y2="105" stroke="#FFFFFF" strokeWidth="2.5" />
                        <text x="70" y="105" fill="#FFFFFF" fontSize="10">White Incident Ray (i={prismAngleI}°)</text>
                        <line x1="200" y1="105" x2="280" y2="120" stroke="#FFD000" strokeWidth="2" strokeDasharray="3 3" />
                        <line x1="280" y1="120" x2="430" y2="80" stroke="#FF0055" strokeWidth="2" />
                        <line x1="280" y1="120" x2="440" y2="100" stroke="#FFD000" strokeWidth="2" />
                        <line x1="280" y1="120" x2="450" y2="120" stroke="#00E5A3" strokeWidth="2" />
                        <line x1="280" y1="120" x2="460" y2="140" stroke="#00C0FF" strokeWidth="2" />
                        <text x="380" y="70" fill="#FF0055" fontSize="10">Red (min deviation)</text>
                        <text x="390" y="155" fill="#00C0FF" fontSize="10">Violet (max deviation)</text>
                      </svg>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="text-xs text-slate-300 flex justify-between">
                          <span>Incident Angle (i)</span>
                          <span>{prismAngleI}°</span>
                        </label>
                        <input
                          type="range"
                          min="25"
                          max="75"
                          value={prismAngleI}
                          onChange={(e) => setPrismAngleI(parseInt(e.target.value))}
                          className="w-full accent-[#0066FF]"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-300 flex justify-between">
                          <span>Glass Refractive Index (μ)</span>
                          <span>{prismMu}</span>
                        </label>
                        <input
                          type="range"
                          min="1.3"
                          max="1.8"
                          step="0.01"
                          value={prismMu}
                          onChange={(e) => setPrismMu(parseFloat(e.target.value))}
                          className="w-full accent-[#FF7A00]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. SIMULATOR: NEWTON'S RINGS */}
                {activeLab.id === "lab-newtons-rings" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Dark Ring Order $n$: <strong className="text-amber-400">{ringN}</strong></span>
                      <span>Ring Interval $p$: <strong className="text-amber-400">{ringP}</strong></span>
                      <span>Lens Radius $R$: <strong className="text-cyan-400">{ringR} cm</strong></span>
                      <span>Calculated $\lambda$: <strong className="text-emerald-400 font-mono text-sm">{computedLambda.toFixed(1)} nm</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
                      {/* Circular Newton's Rings Concentric Patterns */}
                      <div className="relative w-40 h-40 flex items-center justify-center">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
                          <div
                            key={r}
                            className="absolute rounded-full border border-amber-400/80 pointer-events-none"
                            style={{
                              width: `${r * 18}px`,
                              height: `${r * 18}px`,
                              boxShadow: `0 0 4px rgba(251, 191, 36, 0.4)`
                            }}
                          />
                        ))}
                        {/* Central Dark Spot */}
                        <div className="w-3 h-3 bg-black rounded-full border border-slate-700" />
                        {/* Microscope Crosshair */}
                        <div className="absolute w-full h-[1px] bg-red-500/80" />
                        <div className="absolute h-full w-[1px] bg-red-500/80" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Dark Ring $n$: {ringN}</label>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={ringN}
                          onChange={(e) => setRingN(parseInt(e.target.value))}
                          className="w-full accent-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Interval $p$: {ringP}</label>
                        <input
                          type="range"
                          min="5"
                          max="15"
                          value={ringP}
                          onChange={(e) => setRingP(parseInt(e.target.value))}
                          className="w-full accent-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Curvature $R$: {ringR} cm</label>
                        <input
                          type="range"
                          min="50"
                          max="200"
                          step="10"
                          value={ringR}
                          onChange={(e) => setRingR(parseInt(e.target.value))}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. SIMULATOR: PHOTOELECTRIC EFFECT */}
                {activeLab.id === "lab-photoelectric" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Wavelength: <strong className="text-cyan-400">{peWavelength} nm</strong></span>
                      <span>Photon Energy: <strong className="text-amber-400">{photonEnergyEv.toFixed(2)} eV</strong></span>
                      <span>Stopping Potential $V_0$: <strong className="text-emerald-400 font-mono text-sm">{stoppingPotential.toFixed(2)} V</strong></span>
                      <span>Photocurrent: <strong className="text-[#FF7A00] font-mono text-sm">{photoCurrent} μA</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-around p-4 relative">
                      {/* Cathode Plate */}
                      <div className="w-8 h-28 bg-slate-600 rounded-sm border-2 border-slate-400 flex items-center justify-center text-[10px] font-mono text-slate-300">
                        Cathode (Cs)
                      </div>

                      {/* Ejected Photoelectrons Stream */}
                      <div className="flex items-center gap-2 overflow-hidden px-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                              parseFloat(photoCurrent) > 0 ? "bg-cyan-400 animate-ping shadow-[0_0_8px_cyan]" : "bg-slate-700"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Anode Collector */}
                      <div className="w-8 h-28 bg-slate-600 rounded-sm border-2 border-slate-400 flex items-center justify-center text-[10px] font-mono text-slate-300">
                        Anode
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Light Wavelength ({peWavelength} nm)</label>
                        <input
                          type="range"
                          min="200"
                          max="700"
                          value={peWavelength}
                          onChange={(e) => setPeWavelength(parseInt(e.target.value))}
                          className="w-full accent-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Intensity ({peIntensity}%)</label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={peIntensity}
                          onChange={(e) => setPeIntensity(parseInt(e.target.value))}
                          className="w-full accent-amber-400"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-300 block mb-1">Reverse Voltage ({peReverseVoltage} V)</label>
                        <input
                          type="range"
                          min="0"
                          max="3.0"
                          step="0.1"
                          value={peReverseVoltage}
                          onChange={(e) => setPeReverseVoltage(parseFloat(e.target.value))}
                          className="w-full accent-rose-400"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. SIMULATOR: ACID-BASE TITRATION */}
                {activeLab.id === "lab-acid-base" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>0.1M HCl in Flask: <strong className="text-white">25.0 mL</strong></span>
                      <span>0.1M NaOH Added: <strong className="text-[#00C0FF] text-sm">{titrantAdded} mL</strong></span>
                      <span>Solution pH: <strong className={`text-base font-mono ${currentPH >= 8.2 ? "text-pink-400" : currentPH >= 7.0 ? "text-emerald-400" : "text-amber-400"}`}>{currentPH}</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-around relative p-4">
                      {/* Burette Column */}
                      <div className="flex flex-col items-center">
                        <div className="w-6 h-28 bg-slate-800 border-2 border-slate-600 rounded-t flex flex-col justify-end p-0.5">
                          <div
                            className="w-full bg-[#00C0FF]/60 transition-all rounded-xs"
                            style={{ height: `${Math.max(5, 100 - (titrantAdded / 50) * 100)}%` }}
                          />
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">Burette (0.1M NaOH)</div>
                      </div>

                      {/* Conical Flask */}
                      <div className="flex flex-col items-center">
                        <div className="w-24 h-24 relative flex items-end justify-center">
                          <svg className="w-full h-full" viewBox="0 0 100 100">
                            <polygon points="40,10 60,10 60,35 85,85 15,85 40,35" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
                            <polygon
                              points="35,45 65,45 83,83 17,83"
                              fill={isPink ? "#F43F5E" : "#E2E8F020"}
                              opacity={isPink ? "0.8" : "0.3"}
                              className="transition-colors duration-500"
                            />
                          </svg>
                        </div>
                        <div className="text-[10px] font-bold text-slate-300 mt-1">
                          Flask State: {isPink ? "ENDPOINT REACHED (Pink)" : "Clear / Acidic"}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        onClick={() => setTitrantAdded((prev) => Math.min(50, Math.round((prev + 1.0) * 10) / 10))}
                        className="px-4 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        + Add 1.0 mL NaOH
                      </button>
                      <button
                        onClick={() => setTitrantAdded((prev) => Math.min(50, Math.round((prev + 0.1) * 10) / 10))}
                        className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl cursor-pointer"
                      >
                        + Dropwise (0.1 mL)
                      </button>
                      <button
                        onClick={() => setTitrantAdded(0)}
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Flask</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. SIMULATOR: FLAME TEST SALT ANALYSIS */}
                {activeLab.id === "lab-flame-test" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Selected Salt Cation: <strong className="text-white text-sm">{selectedSalt}</strong></span>
                      <span>Emission Spectrum: <strong className="text-[#FFD000] text-sm">{flameColors[selectedSalt]?.spectrum}</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-16 h-28 rounded-full blur-xs transition-all duration-300 animate-pulse"
                          style={{
                            backgroundColor: flameColors[selectedSalt]?.rgb || "#FFD000",
                            boxShadow: `0 0 45px 15px ${flameColors[selectedSalt]?.rgb}80`
                          }}
                        />
                        <div className="w-6 h-10 bg-slate-700 rounded-b mt-1 border-t border-slate-500" />
                        <div className="w-12 h-2 bg-slate-600 rounded-full" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {Object.keys(flameColors).map((salt) => (
                        <button
                          key={salt}
                          onClick={() => setSelectedSalt(salt)}
                          className={`p-2 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer ${
                            selectedSalt === salt
                              ? "bg-white text-slate-950 ring-2 ring-[#0066FF]"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                          }`}
                        >
                          <span>{salt}</span>
                          <div
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: flameColors[salt].rgb }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. SIMULATOR: OHM'S LAW */}
                {activeLab.id === "lab-ohms-law" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Voltage Supply ($V$): <strong className="text-cyan-400">{ohmVoltage} V</strong></span>
                      <span>Resistance ($R$): <strong className="text-amber-400">{ohmResistance} $\Omega$</strong></span>
                      <span>Circuit Current ($I$): <strong className="text-emerald-400 font-mono text-sm">{ohmCurrent} A</strong></span>
                      <span>Power Dissipated ($P$): <strong className="text-rose-400 font-mono text-sm">{ohmPower} W</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-around p-4 relative">
                      <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-center">
                        <div className="text-[10px] text-slate-400">Voltmeter</div>
                        <div className="text-lg font-mono font-bold text-cyan-400">{ohmVoltage} V</div>
                      </div>

                      <div className="w-20 h-10 border-t-2 border-b-2 border-dashed border-amber-400 flex items-center justify-center text-xs font-bold text-amber-400">
                        {ohmResistance} $\Omega$
                      </div>

                      <div className="p-3 bg-slate-900 border border-slate-700 rounded-xl text-center">
                        <div className="text-[10px] text-slate-400">Ammeter</div>
                        <div className="text-lg font-mono font-bold text-emerald-400">{ohmCurrent} A</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="text-xs text-slate-300 flex justify-between">
                          <span>Voltage ($V$): {ohmVoltage} V</span>
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="30"
                          value={ohmVoltage}
                          onChange={(e) => setOhmVoltage(parseInt(e.target.value))}
                          className="w-full accent-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-300 flex justify-between">
                          <span>Resistance ($R$): {ohmResistance} $\Omega$</span>
                        </label>
                        <input
                          type="range"
                          min="5"
                          max="100"
                          value={ohmResistance}
                          onChange={(e) => setOhmResistance(parseInt(e.target.value))}
                          className="w-full accent-amber-400"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. SIMULATOR: VIRTUAL MICROSCOPE */}
                {activeLab.id === "lab-compound-microscope" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Mounted Specimen: <strong className="text-emerald-400 text-sm">{microscopeSlide}</strong></span>
                      <span>Objective Lens: <strong className="text-[#00C0FF] text-sm">{microscopeZoom}x</strong></span>
                      <span>Focus Sharpness: <strong className={microscopeFocus === 50 ? "text-emerald-400" : "text-amber-400"}>{microscopeFocus === 50 ? "100% Crisp (In Focus)" : "Adjust Knob"}</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center relative overflow-hidden">
                      <div
                        className="w-36 h-36 rounded-full border-4 border-slate-700 bg-emerald-950 flex items-center justify-center relative overflow-hidden transition-all duration-300 shadow-2xl"
                        style={{
                          filter: `blur(${Math.abs(microscopeFocus - 50) / 7}px)`,
                        }}
                      >
                        <div className="grid grid-cols-3 gap-2 p-2 opacity-85">
                          <div className="w-8 h-8 rounded-full border-2 border-emerald-400 bg-emerald-700/40 flex items-center justify-center">
                            <div className="w-2 h-4 bg-emerald-300 rounded-full" />
                          </div>
                          <div className="w-8 h-8 rounded-full border-2 border-emerald-400 bg-emerald-700/40 flex items-center justify-center">
                            <div className="w-2 h-4 bg-emerald-300 rounded-full" />
                          </div>
                          <div className="w-8 h-8 rounded-full border-2 border-emerald-400 bg-emerald-700/40 flex items-center justify-center">
                            <div className="w-2 h-4 bg-emerald-300 rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label className="text-xs text-slate-300 flex justify-between mb-1">
                          <span>Focus Knob</span>
                          <span>{microscopeFocus === 50 ? "Perfect Focus (50)" : `${microscopeFocus}`}</span>
                        </label>
                        <input
                          type="range"
                          min="20"
                          max="80"
                          value={microscopeFocus}
                          onChange={(e) => setMicroscopeFocus(parseInt(e.target.value))}
                          className="w-full accent-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-300 mb-1 block">Switch Specimen Slide</label>
                        <div className="flex gap-2">
                          {["Leaf Stomata", "Onion Epidermis", "Hydrilla Chloroplast"].map((s) => (
                            <button
                              key={s}
                              onClick={() => setMicroscopeSlide(s)}
                              className={`px-2 py-1 rounded text-[10px] font-bold ${
                                microscopeSlide === s ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-400"
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. SIMULATOR: DIGITAL LOGIC GATES */}
                {activeLab.id === "lab-logic-gates" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                      <span>Gate: <strong className="text-white text-sm">{gateType}</strong></span>
                      <span>Input A: <strong className={inputA ? "text-emerald-400" : "text-rose-400"}>{inputA ? "1 (HIGH)" : "0 (LOW)"}</strong></span>
                      <span>Input B: <strong className={inputB ? "text-emerald-400" : "text-rose-400"}>{inputB ? "1 (HIGH)" : "0 (LOW)"}</strong></span>
                      <span>Output LED: <strong className={`text-base font-bold ${gateOutput ? "text-emerald-400" : "text-slate-500"}`}>{gateOutput ? "1 (ON)" : "0 (OFF)"}</strong></span>
                    </div>

                    <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-around p-4 relative">
                      <div className="flex flex-col gap-3">
                        <button
                          onClick={() => setInputA(!inputA)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer ${
                            inputA ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/50" : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          <span>Input A: {inputA ? "1" : "0"}</span>
                        </button>
                        <button
                          onClick={() => setInputB(!inputB)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer ${
                            inputB ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/50" : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          <span>Input B: {inputB ? "1" : "0"}</span>
                        </button>
                      </div>

                      <div className="w-20 h-16 rounded-2xl bg-blue-950/80 border-2 border-[#0066FF] flex items-center justify-center text-white font-mono font-bold text-sm">
                        {gateType}
                      </div>

                      <div className="flex flex-col items-center">
                        <div
                          className={`w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center font-bold ${
                            gateOutput
                              ? "bg-emerald-500 border-emerald-300 text-slate-950 shadow-[0_0_30px_10px_rgba(16,185,129,0.7)]"
                              : "bg-slate-800 border-slate-700 text-slate-500"
                          }`}
                        >
                          {gateOutput ? "1" : "0"}
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 mt-2">LED Lamp</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(["AND", "OR", "NAND", "NOR", "XOR", "NOT"] as const).map((g) => (
                        <button
                          key={g}
                          onClick={() => setGateType(g)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            gateType === g ? "bg-[#0066FF] text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 9. SIMULATOR: GENERIC/OTHER LABS */}
                {activeLab.id !== "lab-prism-optics" &&
                  activeLab.id !== "lab-newtons-rings" &&
                  activeLab.id !== "lab-photoelectric" &&
                  activeLab.id !== "lab-acid-base" &&
                  activeLab.id !== "lab-flame-test" &&
                  activeLab.id !== "lab-ohms-law" &&
                  activeLab.id !== "lab-compound-microscope" &&
                  activeLab.id !== "lab-logic-gates" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between text-xs text-slate-300">
                        <span>Experiment: <strong className="text-white">{activeLab.title}</strong></span>
                        <span className="text-[#00C0FF] font-bold">Odisha NEP-2020 Practical Core</span>
                      </div>

                      <div className="h-44 bg-slate-950 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-6 text-center">
                        <Atom className="w-10 h-10 text-[#0066FF] mb-2 animate-spin duration-10000" />
                        <h4 className="text-sm font-bold text-white mb-1">{activeLab.title}</h4>
                        <p className="text-xs text-slate-400 max-w-md">
                          {activeLab.description}
                        </p>
                      </div>

                      <div className="flex justify-center pt-2">
                        <button
                          onClick={() => onOpenAISakhaViva?.(activeLab.title)}
                          className="py-2.5 px-5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-xl flex items-center gap-2"
                        >
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Get Full Step-by-Step Lab Protocol & Viva Q&As</span>
                        </button>
                      </div>
                    </div>
                  )}
              </div>
            )}

            {/* TAB 2: THEORY & GOVERNING FORMULAS */}
            {activeTab === "theory" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4 text-slate-800">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0066FF]">
                  <BookOpen className="w-4 h-4" />
                  <span>Governing Principles & Odisha University Exam Theory</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Underlying Formula:</h4>
                  <div className="p-3 bg-blue-50/60 rounded-lg font-mono text-xs sm:text-sm text-blue-900 border border-blue-100">
                    {activeLab.formula || "E = mc^2 / Standard Practical Governing Equation"}
                  </div>
                </div>

                {activeLab.apparatus && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Required Laboratory Apparatus:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      {activeLab.apparatus.map((app, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs text-slate-600 leading-relaxed">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Detailed Mechanism:</h4>
                  <p>{activeLab.theory || activeLab.description}</p>
                </div>
              </div>
            )}

            {/* TAB 3: VIVA VOCE QUESTIONS */}
            {activeTab === "viva" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4 text-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <HelpCircle className="w-4 h-4 text-[#FF7A00]" />
                    <span>Top Odisha University Practical Viva Questions</span>
                  </div>
                  <button
                    onClick={() => onOpenAISakhaViva?.(activeLab.title)}
                    className="text-xs font-bold text-[#0066FF] hover:underline flex items-center gap-1"
                  >
                    <span>More with AI Sakha</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <p className="text-xs font-bold text-slate-900">Q1: What is the main source of systematic error in this experiment?</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Answer:</strong> Parallax error when reading instruments, improper leveling of the spectrometer/microscope base, and temperature-induced changes in fluid viscosity/refractive index.
                    </p>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <p className="text-xs font-bold text-slate-900">Q2: Why is monochromatic sodium light preferred over white light in optical experiments?</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Answer:</strong> White light consists of continuous wavelengths, resulting in overlapping colored fringes that quickly blur out. Sodium D-lines (589 nm) produce distinct high-contrast interference fringes.
                    </p>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                    <p className="text-xs font-bold text-slate-900">Q3: How do you verify the zero error of the vernier scale / burette?</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Answer:</strong> Align the zero mark of the vernier scale with the main scale; any initial offset must be algebraically subtracted from all subsequent readings.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs shrink-0">
              <div className="flex items-center gap-2 text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Odisha Higher Education Dept NEP-2020 Practical Core Aligned</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl cursor-pointer"
                >
                  Close Lab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

