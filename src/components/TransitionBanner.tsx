import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export const TransitionBanner: React.FC = () => {
  return (
    <div className="relative z-20 w-full overflow-hidden bg-black border-y border-neutral-800">
      {/* Ticker / Transition Marquee */}
      <div className="py-3 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-b border-neutral-800/80">
        <div className="flex items-center justify-between max-w-7xl mx-auto px-6 text-xs font-mono">
          <div className="flex items-center gap-3 text-[var(--color-neon-green)]">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-neon-green)] animate-ping" />
            <span className="tracking-widest uppercase font-semibold">Tonal Transition: Raw Agility &rarr; Strategic Execution</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-neutral-400">
            <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-cyan-400" /> Living Systems Architecture</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[var(--color-neon-orange)]" /> Enterprise Scalability</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-amber-400" /> Production Validated</span>
          </div>
        </div>
      </div>

      {/* Visual Transition Bridge */}
      <div className="bg-gradient-to-b from-neutral-950 to-neutral-50 pt-8 pb-4 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/90 text-neutral-300 text-xs font-mono border border-neutral-700/60 shadow-inner mb-2"
        >
          <span className="text-[var(--color-neon-green)] font-bold">// 001</span>
          <span>SHIFTING FROM UNCONSTRAINED PROTOTYPING TO MEASURABLE VALUE</span>
          <ArrowRight className="w-3.5 h-3.5 text-[var(--color-neon-orange)]" />
        </motion.div>
      </div>
    </div>
  );
};
