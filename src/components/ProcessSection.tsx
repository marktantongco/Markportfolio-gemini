import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, Play, RefreshCw, X, CheckCircle, AlertTriangle, ArrowRight, Layers } from 'lucide-react';

interface StepDetail {
  num: string;
  icon: string;
  lucide: React.ReactNode;
  title: string;
  tagline: string;
  desc: string;
  keyQuestion: string;
  checklist: string[];
  failureMode: string;
  deliverables: string[];
}

export const ProcessSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<StepDetail | null>(null);

  const steps: StepDetail[] = [
    {
      num: "01",
      icon: "🔍",
      lucide: <Search className="w-6 h-6 text-indigo-600" />,
      title: "Diagnose",
      tagline: "Uncover the Irreducible Truth",
      desc: "State explicit assumptions before touching tools. Identify what you truly need versus what was superficially requested. Rank every requirement by business impact.",
      keyQuestion: "What is the single bottleneck that, if solved, makes all other problems irrelevant?",
      checklist: [
        "Audit current creative pipeline and technical debt",
        "Define quantitative conversion and performance targets",
        "Map edge cases and operational constraints",
        "Establish non-negotiable architectural boundaries"
      ],
      failureMode: "Solving the wrong problem with high speed and zero alignment.",
      deliverables: ["Diagnostic Matrix", "Success Criteria", "Constraint Blueprint"]
    },
    {
      num: "02",
      icon: "🏗️",
      lucide: <Compass className="w-6 h-6 text-cyan-600" />,
      title: "Architect",
      tagline: "Structure Dictates Everything",
      desc: "Scaffold the mental and technical models first. Physics-first prompt architectures, design token matrices, and component hierarchies. Structure dictates everything; beauty follows naturally.",
      keyQuestion: "Is the underlying system deterministic, reproducible, and self-contained?",
      checklist: [
        "Define atomic design token scales and WCAG contrast rules",
        "Engineer physics-first multi-layer prompt architectures",
        "Establish GPU render budgets (<16ms frame targets)",
        "Lock data schemas and structured JSON-LD entity graph"
      ],
      failureMode: "Building decorative UI on an unstable, non-reproducible foundation.",
      deliverables: ["Token Schema", "System Architecture Plan", "Prompt Meta-Graph"]
    },
    {
      num: "03",
      icon: "🚀",
      lucide: <Play className="w-6 h-6 text-emerald-600" />,
      title: "Execute",
      tagline: "Working Code. Zero Pseudocode.",
      desc: "Ship working, production-grade code in rapid atomic increments. No theoretical stubs, silent handlers, or unrendered placeholders. Every release compiles and runs natively.",
      keyQuestion: "Does every interactive state provide immediate, accessible tactile feedback?",
      checklist: [
        "Implement production components with strict TypeScript types",
        "Integrate WebGPU shaders and hardware-accelerated loops",
        "Build real OAuth / API integrations without mock delays",
        "Audit bundle weights and enforce sub-3s cold load targets"
      ],
      failureMode: "Premature abstraction and half-baked mock stubs.",
      deliverables: ["Production Web Application", "Automated Pipeline", "Live Telemetry"]
    },
    {
      num: "04",
      icon: "💎",
      lucide: <RefreshCw className="w-6 h-6 text-amber-600" />,
      title: "Refine",
      tagline: "Relentless Quality Gates",
      desc: "Challenge the implementation ruthlessly. Push back on suboptimal paths. Prioritize long-term compounding success over short-term convenience. Quality is the only durable moat.",
      keyQuestion: "Will this system continue generating value without human babysitting?",
      checklist: [
        "Execute automated WCAG 2.1 AA/AAA accessibility audit",
        "Run cross-device stress testing and responsive verification",
        "Deploy Generative Engine Optimization (GEO) verification",
        "Package modular documentation and scaling handover"
      ],
      failureMode: "Shipping without stress-testing accessibility or performance budgets.",
      deliverables: ["Quality Audit Report", "Deployment Package", "Evolution Guide"]
    }
  ];

  return (
    <section id="process" className="py-24 md:py-32 relative bg-white border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-300/80 text-neutral-700 font-mono text-xs uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            Execution Methodology
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-neutral-900 tracking-tight leading-[1.08] mb-6">
            The Scaffold Method
          </h2>
          <p className="text-lg text-neutral-600 font-normal leading-relaxed">
            A disciplined 4-stage framework engineered to eliminate guesswork, enforce mathematical precision, and guarantee production-ready results. Click any phase to inspect the execution blueprint.
          </p>
        </div>

        {/* Interactive 4-Card Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedStep(step)}
              className="relative p-7 rounded-3xl bg-neutral-50 hover:bg-white hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-neutral-200/80 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-bold text-neutral-400 group-hover:text-indigo-600 transition-colors">
                    PHASE // {step.num}
                  </span>
                  <div className="p-2.5 rounded-2xl bg-white border border-neutral-200 shadow-2xs group-hover:scale-110 transition-transform">
                    {step.lucide}
                  </div>
                </div>

                <h3 className="text-2xl font-display font-bold text-neutral-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {step.title}
                </h3>
                <h4 className="text-xs font-mono font-medium text-neutral-500 uppercase tracking-wider mb-4">
                  {step.tagline}
                </h4>
                <p className="text-neutral-600 text-sm leading-relaxed mb-6 font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200/60 flex items-center justify-between text-xs font-mono text-neutral-500 group-hover:text-indigo-600 transition-colors">
                <span>Inspect Blueprint</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scaffold Method Interactive Detail Modal */}
        <AnimatePresence>
          {selectedStep && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedStep(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                className="bg-white rounded-3xl max-w-2xl w-full border border-neutral-200 shadow-2xl overflow-hidden relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="p-8 pb-6 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 text-white relative">
                  <button
                    onClick={() => setSelectedStep(null)}
                    aria-label="Close modal"
                    className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-green)]"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-neon-green)] uppercase tracking-widest mb-2">
                    <span>PHASE // {selectedStep.num}</span>
                    <span>&middot;</span>
                    <span>THE SCAFFOLD METHOD</span>
                  </div>

                  <h3 className="text-3xl font-display font-bold text-white mb-1">
                    {selectedStep.title}
                  </h3>
                  <p className="text-neutral-300 text-sm font-light">
                    {selectedStep.tagline}
                  </p>
                </div>

                {/* Body */}
                <div className="p-8 space-y-6 max-h-[65vh] overflow-y-auto">
                  {/* Key Question */}
                  <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 text-indigo-950">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 mb-1">
                      Critical Guiding Question
                    </span>
                    <p className="text-sm font-medium italic">
                      &ldquo;{selectedStep.keyQuestion}&rdquo;
                    </p>
                  </div>

                  {/* Execution Checklist */}
                  <div>
                    <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-3">
                      Execution Blueprint Checklist
                    </h4>
                    <div className="space-y-2.5">
                      {selectedStep.checklist.map((item, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm text-neutral-700">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Failure Mode Avoided */}
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70">
                    <div className="flex items-center gap-2 text-amber-900 font-mono text-xs font-bold uppercase tracking-wider mb-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      Failure Mode Avoided
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      {selectedStep.failureMode}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-2">
                      Artifact Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedStep.deliverables.map((del, i) => (
                        <span key={i} className="px-3 py-1 rounded-lg bg-neutral-100 text-neutral-800 text-xs font-mono border border-neutral-200 font-medium">
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-neutral-50 border-t border-neutral-200/80 flex items-center justify-between">
                  <span className="text-xs text-neutral-500 font-mono">
                    Ready to execute?
                  </span>
                  <button
                    onClick={() => {
                      setSelectedStep(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2 rounded-xl bg-neutral-900 text-white hover:bg-black font-mono text-xs uppercase tracking-wider font-semibold shadow transition-all"
                  >
                    Initiate Diagnosis &rarr;
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
