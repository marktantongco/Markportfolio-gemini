import React from 'react';
import { motion } from 'motion/react';
import { Crosshair, Zap, Search, Heart, ShieldCheck, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const ClaritySection: React.FC = () => {
  const focusAreas = [
    {
      icon: <Crosshair className="w-5 h-5 text-indigo-600" />,
      title: "Deepening AI image enhancement workflows",
      desc: "Full ComfyUI & Flux pipelines with ACES color grading and automated prompt critique matrices.",
      status: "Active Production",
      metric: "70% Time Saved"
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-600" />,
      title: "powerUP Brand Runtime Architecture",
      desc: "Subgroup voting telemetry determining live visual state in React/Vite with WebGPU acceleration.",
      status: "Scaling Beta",
      metric: "60 FPS Runtime"
    },
    {
      icon: <Search className="w-5 h-5 text-emerald-600" />,
      title: "Refining SEO/GEO optimization frameworks",
      desc: "Generative Engine Optimization schemas and citation engineering for AI search dominance.",
      status: "Continuous",
      metric: "3x Organic Citations"
    }
  ];

  const valuePillars = [
    { title: "Deterministic Output", desc: "No pseudocode or fuzzy prompts. Everything compiles, executes, and scales." },
    { title: "Systemic Craft", desc: "Craft is not decoration—it is the direct result of mathematical and typographic balance." },
    { title: "Long-Term Value", desc: "Building durable infrastructure that compounds instead of disposable marketing fluff." }
  ];

  return (
    <section id="clarity" className="clean-section py-24 md:py-32 relative bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-300/80 text-neutral-700 font-mono text-xs uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
            Strategic Clarity
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-neutral-900 leading-[1.08] mb-6">
            AI Creative Strategist <span className="text-neutral-400 font-light">&middot; 2026</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-700 font-normal leading-relaxed">
            Transitioning from raw technical execution into strategic architecture. I design living systems that scale creative output, eliminate production bottlenecks, and maintain uncompromising brand integrity.
          </p>
        </div>

        {/* 2-Column Grid: Values & Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Identity & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-200/80 space-y-6">
              <h3 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                Strategic Principles
              </h3>
              
              <div className="space-y-4">
                {valuePillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900">{pillar.title}</h4>
                      <p className="text-xs text-neutral-600 leading-normal">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social / Faith Pillar */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                  <span className="text-xs font-medium text-neutral-700">Faith & empowerment social presence</span>
                </div>
                <a 
                  href="https://instagram.com/markytanky" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  @markytanky <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Quick Quote Card */}
            <div className="p-6 rounded-2xl bg-neutral-900 text-white shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 font-display text-8xl font-black select-none">
                MAT
              </div>
              <p className="text-sm font-light italic leading-relaxed text-neutral-200 relative z-10 mb-3">
                &ldquo;I don&apos;t ask what the tool can do. I ask what needs to be built—then I find or forge the tool to execute it.&rdquo;
              </p>
              <span className="font-mono text-xs text-[var(--color-neon-green)] uppercase tracking-wider block">
                &mdash; Operating Manifesto
              </span>
            </div>
          </motion.div>

          {/* Right Column: Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-sm border border-neutral-200/80"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-100">
              <h3 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Active Technical Initiatives
              </h3>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                Q2/Q3 2026
              </span>
            </div>
            
            <div className="space-y-6">
              {focusAreas.map((area, idx) => (
                <div 
                  key={idx} 
                  className="p-5 rounded-2xl bg-neutral-50/80 border border-neutral-100 hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white border border-neutral-200/70 shadow-2xs group-hover:scale-105 transition-transform shrink-0">
                      {area.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900 text-base mb-1 group-hover:text-indigo-600 transition-colors">
                        {area.title}
                      </h4>
                      <p className="text-sm text-neutral-600 leading-relaxed max-w-md">
                        {area.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-200/60">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-semibold uppercase tracking-wider">
                      {area.status}
                    </span>
                    <span className="text-xs font-mono text-neutral-500 font-medium">
                      {area.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Strategic Summary Box */}
            <div className="mt-8 p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center gap-3 text-xs text-indigo-900">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                All technical initiatives are benchmarked against live telemetry, ensuring production stability and sub-second execution.
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
