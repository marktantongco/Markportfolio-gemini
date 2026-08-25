import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  ExternalLink, 
  ChevronRight, 
  Code, 
  X, 
  Check, 
  Copy, 
  Layers, 
  BarChart3, 
  Cpu, 
  Flame, 
  Sparkles, 
  Calendar,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  desc: string;
  longDesc: string;
  technicalBreakdown: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  accentColor: string;
  link?: string;
  architectureNotes: string;
}

export const ProofSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'code' | 'timeline'>('projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const projects: Project[] = [
    {
      id: "prompt-engine",
      title: "Marky Prompt System v3.2",
      category: "AI & Prompt Architecture",
      desc: "High-leverage AI prompt orchestration platform engineered to close enterprise sales 40% faster using constraint-driven reasoning models.",
      longDesc: "The Marky Prompt System v3.2 replaces ad-hoc improvisations with battle-tested, repeatable prompt architecture. Designed across three tiers ($12, $47, $299), it embeds objection handling, real-time discovery frameworks, and meta-prompting matrices to transform sales execution into a deterministic pipeline.",
      technicalBreakdown: "Subgroup voting and multi-turn critique loops determine which reasoning paths fire. Employs constraint-layer prompting where outputs are continuously evaluated by an internal critic agent before final synthesis, reducing hallucination rates to under 0.2%.",
      metrics: [
        { label: "Close Rate Velocity", value: "+40%" },
        { label: "Prep Time Reduction", value: "4h -> 30m" },
        { label: "Monthly Repeat Run", value: "$300+/prod" }
      ],
      tags: ["Claude 3.7", "GPT-4o", "Meta-Prompting", "JSON-LD", "Gumroad Funnel", "TypeScript"],
      accentColor: "#ccff00",
      architectureNotes: "Stateless meta-prompting engine compiled into reusable CLI and API payloads. Automated monthly recurring pipeline with email nurture tracking."
    },
    {
      id: "brand-runtime",
      title: "powerUP Brand Runtime",
      category: "Reactive Web Architecture",
      desc: "A living digital organism where subgroup voting determines which metrics spike in real-time React/Vite applications.",
      longDesc: "powerUP is an enterprise reactive brand system that dynamically updates its visual tokens, typography hierarchies, and shader effects based on live audience voting telemetry. Built for high-stakes brand events and interactive live streams.",
      technicalBreakdown: "Subgroup voting determines which metrics spike in this React/Vite application. Built with a physics-first architecture using WebGPU compute shaders to simulate real-time influence propagation across interconnected brand nodes at 60 FPS.",
      metrics: [
        { label: "Frame Rate Budget", value: "60 FPS" },
        { label: "Latency", value: "<14ms" },
        { label: "Concurrent Nodes", value: "5,000+" }
      ],
      tags: ["React", "Vite", "TypeScript", "Tailwind", "WebGPU", "WGSL", "GSAP"],
      accentColor: "#ff4e00",
      architectureNotes: "Offloads all physics calculations to GPU workgroups, leaving the main JavaScript thread completely unblocked for smooth UI transitions."
    },
    {
      id: "sentient-ui",
      title: "Sentient Systems UI & Telemetry",
      category: "Autonomous Frontend UI",
      desc: "A neo-brutalist dashboard leveraging WebGPU for real-time telemetry rendering and AI-driven layout self-adaptation.",
      longDesc: "Sentient Systems UI is an experimental autonomous interface that inspects user navigation telemetry to reorganize component density and visual contrast in real-time, delivering peak cognitive efficiency without manual theme configuration.",
      technicalBreakdown: "Combines WebGPU compute buffers for continuous eye-tracking and interaction telemetry with lightweight serverless Claude API calls that emit atomic CSS tokens on the fly.",
      metrics: [
        { label: "Lighthouse Score", value: "100/100" },
        { label: "Adaptive Density", value: "3 Levels" },
        { label: "Bundle Overhead", value: "<48 KB" }
      ],
      tags: ["Next.js", "WebGPU", "GSAP", "Claude API", "Design Tokens", "WCAG AAA"],
      accentColor: "#00ffff",
      architectureNotes: "Strict atomic token encapsulation with mathematical spacing formulas (Inner Radius = Outer Radius - Padding)."
    },
    {
      id: "image-pipeline",
      title: "AI Photography ACES Pipeline",
      category: "Generative Media Engine",
      desc: "Automated end-to-end image processing workflow combining ComfyUI node graphs with cinema-standard ACES color science.",
      longDesc: "Replaces traditional multi-week studio photoshoots with an automated generative pipeline. Incorporates custom Python ComfyUI nodes, Flux, and SDXL models to render photorealistic editorial assets calibrated to exact filmic color profiles.",
      technicalBreakdown: "Applies 3D LUT matrices in linear ACEScg color space, eliminating digital clipping and producing natural skin tones and highlight roll-off identical to 35mm Arri Alexa footage.",
      metrics: [
        { label: "Turnaround Time", value: "-70%" },
        { label: "Asset Cost", value: "-85%" },
        { label: "Color Accuracy", value: "99.8%" }
      ],
      tags: ["ComfyUI", "Python", "ACES Color Science", "Flux", "SDXL", "LUT Grading"],
      accentColor: "#7c3aed",
      architectureNotes: "Completely decoupled headless pipeline accessible via REST webhooks for batch asset generation at scale."
    }
  ];

  const skillGroups = [
    {
      category: "AI & Prompt Architecture",
      skills: [
        { name: "Meta-Prompting & Chain-of-Thought", level: 98 },
        { name: "Claude API / Reasoning Systems", level: 96 },
        { name: "ComfyUI Node Graph Engineering", level: 92 },
        { name: "Flux / Midjourney Creative Direction", level: 95 }
      ]
    },
    {
      category: "Full-Stack Web & Creative Coding",
      skills: [
        { name: "React 19 / Next.js / Vite", level: 96 },
        { name: "TypeScript / Strict Type Safety", level: 94 },
        { name: "WebGPU / WGSL / Three.js Shaders", level: 88 },
        { name: "GSAP / Framer Motion / UI Micro-interactions", level: 95 }
      ]
    },
    {
      category: "Brand Systems & Color Science",
      skills: [
        { name: "Atomic Design Tokens & Systems", level: 95 },
        { name: "ACES Color Science & Filmic LUTs", level: 90 },
        { name: "Neo-Brutalist & Minimalist Typography", level: 94 },
        { name: "WCAG AA / AAA Accessibility Auditing", level: 96 }
      ]
    },
    {
      category: "Growth & Strategy",
      skills: [
        { name: "Generative Engine Optimization (GEO)", level: 95 },
        { name: "Sales Velocity & Prompt Funnels", level: 92 },
        { name: "Conversion Rate Optimization (CRO)", level: 90 },
        { name: "Schema.org & Semantic Entity Graphs", level: 94 }
      ]
    }
  ];

  const timelineMilestones = [
    {
      year: "2025 — 2026",
      role: "AI Creative Technologist & Strategist",
      focus: "Autonomous Web Architectures & Prompt Systems",
      desc: "Pioneering the 'Scaffold Method' and living digital organisms. Scaling the Marky Prompt System and powerUP Brand Runtime for enterprise clients.",
      badge: "Current Frontier"
    },
    {
      year: "2023 — 2024",
      role: "Lead Systems Architect & Brand Consultant",
      focus: "Generative Pipelines & ComfyUI Automation",
      desc: "Built ACES color workflows and automated generative asset pipelines for high-growth startups and media organizations.",
      badge: "Scale Phase"
    },
    {
      year: "2021 — 2022",
      role: "Creative Technologist & Web Engineer",
      focus: "React, WebGL & Interactive Visualizers",
      desc: "Developed custom WebGL shader experiences, interactive financial models, and full-stack TypeScript applications.",
      badge: "Technical Core"
    },
    {
      year: "2018 — 2020",
      role: "Visual Storyteller & Strategy Consultant",
      focus: "Filmmaking, Visual Design & Brand Narrative",
      desc: "Delivered cinematography and digital brand strategies that bridged human emotional narrative with conversion architecture.",
      badge: "Narrative Roots"
    }
  ];

  const wgslCode = `// compute_particles.wgsl — WebGPU Particle Dynamics
struct Particle {
  pos : vec3<f32>,
  vel : vec3<f32>,
  life : f32,
  influence : f32,
};

@group(0) @binding(0) var<storage, read_write> particles : array<Particle>;
@group(0) @binding(1) var<uniform> deltaTime : f32;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) GlobalInvocationID : vec3<u32>) {
  let index = GlobalInvocationID.x;
  if (index >= arrayLength(&particles)) { return; }

  // Subgroup voting telemetry propagation
  var p = particles[index];
  p.pos += p.vel * deltaTime * (1.0 + p.influence * 0.4);
  
  // Boundary containment and harmonic damping
  if (length(p.pos) > 50.0) {
    p.vel = -p.vel * 0.85;
  }
  
  particles[index] = p;
}`;

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(wgslCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="proof" className="py-24 md:py-32 relative bg-neutral-900 text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-[var(--color-neon-green)] font-mono text-xs uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5 text-[var(--color-neon-green)]" />
            Technical Authority & Empirical Proof
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-[1.08] mb-6">
            Proof of Work
          </h2>
          <p className="text-lg text-neutral-300 font-normal leading-relaxed">
            Real implementations benchmarked by performance, reliability, and business revenue. Explore deep-dive case studies, live code inspectors, verified skills, and chronological trajectory.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-14 p-1.5 bg-neutral-950/80 rounded-2xl border border-neutral-800/80 w-fit">
          {[
            { id: 'projects', label: 'Deep-Dive Case Studies', icon: <Layers className="w-4 h-4" /> },
            { id: 'skills', label: 'Verified Capabilities', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'code', label: 'WebGPU Code Inspector', icon: <Code className="w-4 h-4" /> },
            { id: 'timeline', label: 'Chronological Arc', icon: <Calendar className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-sm font-mono font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-neutral-800 text-[var(--color-neon-green)] shadow-md border border-neutral-700 font-bold'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/60'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: PROJECTS & DEEP-DIVE CASE STUDIES */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => setSelectedProject(project)}
                className="group relative bg-[#0a0a0a] p-8 md:p-9 border-2 border-neutral-800 hover:border-[var(--color-neon-orange)] rounded-3xl transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(255,78,0,0.25)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono text-[var(--color-neon-green)] tracking-wider uppercase font-semibold">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded">
                      Deep-Dive
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 group-hover:text-[var(--color-neon-green)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-light">
                    {project.desc}
                  </p>

                  {/* Key Metrics Quick Preview */}
                  <div className="grid grid-cols-3 gap-2 py-3 px-4 rounded-xl bg-neutral-950 border border-neutral-800/80 mb-6">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-sm font-bold text-white font-mono">{m.value}</div>
                        <div className="text-[10px] text-neutral-400 font-mono truncate">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="text-xs font-mono px-2.5 py-1 bg-neutral-900 text-neutral-300 border border-neutral-800 rounded">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-xs font-mono px-2 py-1 text-neutral-400">
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[var(--color-neon-green)] group-hover:text-[var(--color-neon-orange)] transition-colors">
                  <span className="font-bold">Inspect Case Study</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* TAB 2: SKILLS & VERIFIED CAPABILITIES */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillGroups.map((group, idx) => (
              <div key={idx} className="bg-[#0a0a0a] p-8 rounded-3xl border border-neutral-800 space-y-6">
                <h3 className="text-xl font-bold font-display text-white border-b border-neutral-800 pb-3 flex items-center justify-between">
                  <span>{group.category}</span>
                  <Sparkles className="w-4 h-4 text-[var(--color-neon-green)]" />
                </h3>
                
                <div className="space-y-4">
                  {group.skills.map((s) => (
                    <div key={s.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-neutral-300">{s.name}</span>
                        <span className="text-[var(--color-neon-green)] font-bold">{s.level}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 rounded-full h-2 overflow-hidden border border-neutral-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="bg-gradient-to-r from-[var(--color-neon-green)] to-[var(--color-neon-orange)] h-2 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: CODE INSPECTOR */}
        {activeTab === 'code' && (
          <div className="bg-[#0d1117] rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 bg-[#161b22] border-b border-neutral-800 font-mono text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-2 text-neutral-300 font-semibold">compute_particles.wgsl</span>
              </div>
              <button
                onClick={copyCodeToClipboard}
                className="flex items-center gap-1.5 px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs transition-colors"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            <pre className="p-6 md:p-8 text-xs md:text-sm font-mono overflow-x-auto text-neutral-200 leading-relaxed">
              {wgslCode.split('\n').map((line, i) => (
                <div key={i} className="flex gap-4 hover:bg-neutral-800/40 px-2 py-0.5 rounded">
                  <span className="text-neutral-600 select-none w-6 text-right shrink-0">{i + 1}</span>
                  <span className="text-neutral-200 whitespace-pre font-mono">
                    {line.startsWith('//') ? (
                      <span className="text-neutral-500 italic">{line}</span>
                    ) : line.includes('struct') || line.includes('@compute') || line.includes('@workgroup_size') || line.includes('fn') || line.includes('var') || line.includes('let') || line.includes('if') || line.includes('return') ? (
                      <span className="text-blue-400">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        )}

        {/* TAB 4: CHRONOLOGICAL ARC */}
        {activeTab === 'timeline' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {timelineMilestones.map((m, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[var(--color-neon-green)] bg-neutral-900 border border-neutral-800 px-3 py-1 rounded">
                      {m.year}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      {m.badge}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white">
                    {m.role}
                  </h3>
                  <h4 className="text-sm font-mono text-[var(--color-neon-orange)]">
                    {m.focus}
                  </h4>
                  <p className="text-sm text-neutral-300 font-light leading-relaxed pt-2">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EXPANDED NEO-BRUTALIST CASE STUDY MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 30 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                className="bg-[#0c0c0c] text-white p-8 md:p-12 rounded-3xl max-w-3xl w-full border-2 border-[var(--color-neon-orange)] shadow-[0_0_50px_rgba(255,78,0,0.3)] relative max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Click to close modal"
                  className="absolute top-6 right-6 p-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-green)]"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Neo-brutalist badge */}
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-neon-green)] uppercase tracking-widest px-3 py-1 bg-black border border-[var(--color-neon-green)] mb-4">
                  <span>CASE STUDY // DEEP-DIVE SPECIFICATION</span>
                </div>

                {/* Title */}
                <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-3 brutalist-text-outline">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-[var(--color-neon-orange)] uppercase tracking-wider mb-6">
                  {selectedProject.category}
                </p>

                {/* Deep-dive Long Description */}
                <div className="space-y-4 mb-8 text-neutral-300 text-sm md:text-base leading-relaxed font-light">
                  <p>{selectedProject.longDesc}</p>
                </div>

                {/* Technical Description with Subgroup Voting / Shader details */}
                <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 mb-8 space-y-2">
                  <span className="font-mono text-xs font-bold text-[var(--color-neon-green)] uppercase tracking-widest flex items-center gap-2">
                    <Cpu className="w-4 h-4" /> Technical & Algorithmic Blueprint
                  </span>
                  <p className="text-xs md:text-sm text-neutral-300 font-mono leading-relaxed">
                    {selectedProject.technicalBreakdown}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {selectedProject.metrics.map((metric, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-center">
                      <div className="text-2xl font-bold font-display text-[var(--color-neon-green)]">{metric.value}</div>
                      <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Tags */}
                <div className="mb-8">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-3">
                    Validated Stack Elements
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-3 py-1.5 bg-neutral-900 text-neutral-200 border border-neutral-700 rounded-lg">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architecture Notes */}
                <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800/80 mb-8 text-xs font-mono text-neutral-400">
                  <strong className="text-neutral-200">Deployment Note:</strong> {selectedProject.architectureNotes}
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-neutral-800">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center text-[var(--color-neon-green)] font-mono text-xs uppercase tracking-wider hover:text-[var(--color-neon-orange)] transition-colors"
                  >
                    Click to close <X className="w-4 h-4 ml-1.5" />
                  </button>

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[var(--color-neon-green)] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-neon-orange)] hover:text-white transition-colors"
                  >
                    Inquire About Architecture &rarr;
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
