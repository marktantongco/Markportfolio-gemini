import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CanvasParticles } from './CanvasParticles';
import { ArrowDown, Terminal, Zap, ShieldAlert, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [scrambledName, setScrambledName] = useState("MARK ANTHONY TANTONGCO");
  const [terminalLine, setTerminalLine] = useState("> System kernel initialized. Model v3.2 active.");

  useEffect(() => {
    // Character scramble effect on load
    const fullName = "MARK ANTHONY TANTONGCO";
    const glyphs = "!<>-_\\/[]{}—=+*^?#________";
    let iteration = 0;
    const interval = setInterval(() => {
      setScrambledName(
        fullName
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return fullName[index];
            }
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("")
      );

      if (iteration >= fullName.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 30);

    // Terminal line cycling
    const terminalLogs = [
      "> Loading WebGPU compute pipeline...",
      "> Neural constraint matrices: 99.4% precision.",
      "> Scaffold Method: Ready for diagnosis.",
      "> Living organisms online. Ready for action."
    ];
    let logIdx = 0;
    const logInterval = setInterval(() => {
      logIdx = (logIdx + 1) % terminalLogs.length;
      setTerminalLine(terminalLogs[logIdx]);
    }, 2800);

    // GSAP ScrollTrigger for Hero 'Living Organism' metaphor
    const ctx = gsap.context(() => {
      if (headlineRef.current && sectionRef.current) {
        gsap.to(headlineRef.current, {
          y: 120,
          scale: 0.94,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          }
        });
      }

      if (hudRef.current && sectionRef.current) {
        gsap.to(hudRef.current, {
          y: -80,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          }
        });
      }
    }, sectionRef);

    return () => {
      clearInterval(interval);
      clearInterval(logInterval);
      ctx.revert();
    };
  }, []);

  const scrollToClarity = () => {
    const el = document.getElementById('clarity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="impact" 
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-[var(--color-brutal-black)] pt-20 pb-16"
    >
      <CanvasParticles />
      
      {/* Cyber Grid & Scanline */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_65%,transparent_100%)] opacity-35 pointer-events-none"></div>

      {/* Aggressive HUD Corner Brackets */}
      <div ref={hudRef} className="absolute inset-x-6 inset-y-24 pointer-events-none z-10 hidden md:block">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--color-neon-green)] opacity-60"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--color-neon-orange)] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400 opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--color-neon-green)] opacity-60"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 font-mono text-[10px] text-neutral-600 -rotate-90 tracking-widest uppercase">
          SYS_VOLTAGE: OPTIMAL // 60FPS
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 font-mono text-[10px] text-neutral-600 rotate-90 tracking-widest uppercase">
          ACES_COLOR: REC709 // WEBGPU
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center">
        {/* Deus Active Badge + Live Status */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[var(--color-neon-green)] text-xs md:text-sm uppercase tracking-widest border border-[var(--color-neon-green)] bg-black/80 px-3.5 py-1.5 shadow-[0_0_15px_rgba(204,255,0,0.25)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-neon-green)] animate-ping"></span>
            <span>DEUS ACTIVE</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-neutral-400 text-xs bg-neutral-900/90 border border-neutral-800 px-3 py-1.5 rounded">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">AI Creative Technologist &middot; 2026 Engine</span>
            <span className="sm:hidden">2026 Engine</span>
          </div>
        </motion.div>

        {/* Aggressive Neo-Brutalist Heading */}
        <div ref={headlineRef} className="w-full">
          <motion.h1 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.88] tracking-tighter text-white mb-6 select-none"
          >
            I FORGE <br />
            <span className="text-[var(--color-neon-orange)] drop-shadow-[0_0_25px_rgba(255,78,0,0.35)]">SENTIENT</span> <br />
            SYSTEMS.
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl"
          >
            {/* Scrambler Identity */}
            <div className="font-mono text-lg md:text-2xl text-[var(--color-neon-green)] font-semibold tracking-tight mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[var(--color-neon-green)] shrink-0" />
              <span>{scrambledName}</span>
            </div>

            <p className="text-base md:text-xl text-neutral-300 font-light leading-relaxed mb-6">
              Engineering living digital organisms at the intersection of high-octane prompt architectures, WebGPU shaders, and strategic brand engines.
            </p>

            {/* Micro Terminal Display */}
            <div className="p-3 bg-black/90 border border-neutral-800 rounded font-mono text-xs text-neutral-400 flex items-center gap-2.5 shadow-inner">
              <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-cyan-300 font-medium">{terminalLine}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Action Prompt */}
      <motion.button 
        onClick={scrollToClarity}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        aria-label="Scroll to clarity section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20 cursor-pointer group focus:outline-none"
      >
        <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest group-hover:text-[var(--color-neon-green)] transition-colors">
          Initialize Exploration
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="text-[var(--color-neon-green)] w-5 h-5 group-hover:scale-110 transition-transform" />
        </motion.div>
      </motion.button>
    </section>
  );
};
