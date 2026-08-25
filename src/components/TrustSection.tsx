import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, ShieldCheck, CheckCircle, Building2 } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const testimonials = [
    {
      quote: "Mark doesn't just deliver mockups or code—he delivers complete living systems. The brand intelligence engine he built thinks for itself and scaled our team's creative velocity by 10x.",
      author: "Sofia Reyes",
      role: "Creative Director",
      company: "Lumina Studio",
      metrics: "10x Production Velocity"
    },
    {
      quote: "He diagnosed our core algorithmic bottleneck before we could even articulate it. The SEO and GEO framework he designed became our entire content OS in three weeks flat.",
      author: "James Alcantara",
      role: "Founder & CEO",
      company: "ContentLab PH",
      metrics: "3x Organic Citations"
    },
    {
      quote: "The AI photography pipeline Mark architected cut our production timeline by 70%. The ACES-grade color output is literally indistinguishable from physical studio film production.",
      author: "Mia Fernandez",
      role: "Head of Visual Direction",
      company: "Pulse Media Group",
      metrics: "-70% Asset Turnaround"
    }
  ];

  const clientLogos = [
    "Enterprise AI Systems",
    "Pacific Cross",
    "Pulse Media",
    "ContentLab",
    "Lumina Studio",
    "Cocolife Agency"
  ];

  return (
    <section id="trust" className="py-24 md:py-32 relative bg-[#fafafa] border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-300/80 text-neutral-700 font-mono text-xs uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            Social Proof & Industry Trust
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-neutral-900 leading-[1.08] mb-6">
            Validated by Leaders
          </h2>
          <p className="text-lg text-neutral-600 font-normal leading-relaxed">
            Collaborating with forward-thinking brands, enterprise agencies, and fast-moving startups to build scalable AI systems that deliver tangible ROI.
          </p>
        </div>

        {/* Staggered Animated Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: idx * 0.2, ease: "easeOut" }}
              className="bg-white p-8 md:p-9 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-200/80 flex flex-col justify-between relative group"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-neutral-100 group-hover:text-indigo-50 transition-colors pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-neutral-700 text-sm md:text-base leading-relaxed font-normal mb-8 italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-neutral-900 text-base">
                    {test.author}
                  </h4>
                  <p className="text-xs text-neutral-500 font-medium">
                    {test.role}, <span className="text-neutral-700 font-semibold">{test.company}</span>
                  </p>
                </div>

                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {test.metrics}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client / Ecosystem Banner */}
        <div className="p-8 rounded-3xl bg-neutral-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-neutral-800">
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-[var(--color-neon-green)] shrink-0" />
            <div>
              <h3 className="font-bold text-white text-base">Enterprise & High-Growth Ecosystems</h3>
              <p className="text-xs text-neutral-400 font-light">Cross-industry deployments across insurance, tech media, and e-commerce.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            {clientLogos.map((client, i) => (
              <span key={i} className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                {client}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
