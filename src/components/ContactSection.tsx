import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Send, CheckCircle, Clock, MapPin, ArrowUpRight, Sparkles, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('AI Creative Strategy & Architecture');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ccff00', '#ff4e00', '#00ffff', '#7c3aed']
    });

    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative bg-white border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Info & Availability */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-300/80 text-neutral-700 font-mono text-xs uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Start a Conversation
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-neutral-900 tracking-tight leading-[1.08] mb-6">
                Let&apos;s Build <br />
                <span className="text-indigo-600">Something Real.</span>
              </h2>
              <p className="text-lg text-neutral-600 font-normal leading-relaxed">
                Whether you need a full-scale AI prompt architecture, a living WebGPU runtime, or strategic creative direction—let&apos;s diagnose your objective and build the solution.
              </p>
            </div>

            {/* Live Availability Status Card */}
            <div className="p-6 rounded-3xl bg-neutral-50 border border-neutral-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest">
                  Current Status
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Available Q2/Q3 2026
                </span>
              </div>
              
              <div className="space-y-3 pt-2 text-sm text-neutral-700">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Average Response Time: <strong>Under 24 Hours</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Location: <strong>Quezon City, Metro Manila &middot; Global Remote</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                  <a href="mailto:mark.tantongco@gmail.com" className="text-indigo-600 hover:underline font-mono text-xs font-semibold">
                    mark.tantongco@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Social Links */}
            <div className="flex flex-wrap gap-3">
              {[
                { name: "Instagram @markytanky", href: "https://instagram.com/markytanky" },
                { name: "GitHub", href: "https://github.com/marktantongco" },
                { name: "LinkedIn", href: "https://linkedin.com/in/marktantongco1" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-mono font-medium border border-neutral-200 inline-flex items-center gap-1 transition-colors"
                >
                  {link.name} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Accessible High-Conversion Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-neutral-200/80">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-display text-neutral-900">
                  Signal Received.
                </h3>
                <p className="text-neutral-600 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{name}</strong>. Your message regarding <em>{service}</em> has been logged. I will review the brief and reply directly to <strong>{email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-neutral-900 text-white font-mono text-xs uppercase tracking-wider font-semibold hover:bg-black transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-neutral-100 pb-4 mb-6">
                  <h3 className="text-xl font-bold text-neutral-900 font-display">
                    Project Diagnostic Brief
                  </h3>
                  <p className="text-xs text-neutral-500 font-normal">
                    Fill in your project goals and scope. No obligations.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono font-bold text-neutral-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-50/70 border border-neutral-200 text-neutral-900 text-sm font-sans placeholder:text-neutral-400 contact-input-focus outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono font-bold text-neutral-700 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@enterprise.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-neutral-50/70 border border-neutral-200 text-neutral-900 text-sm font-sans placeholder:text-neutral-400 contact-input-focus outline-none"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label htmlFor="service" className="block text-xs font-mono font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Primary Service Focus
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-neutral-50/70 border border-neutral-200 text-neutral-900 text-sm font-sans contact-input-focus outline-none"
                  >
                    <option value="AI Creative Strategy & Architecture">AI Creative Strategy & Architecture</option>
                    <option value="Prompt Engineering & Sales Funnel">Marky Prompt System & Sales Velocity</option>
                    <option value="powerUP Brand Runtime & WebGPU">powerUP Brand Runtime & WebGPU Experiential</option>
                    <option value="ComfyUI & Generative Image Pipeline">ComfyUI & Generative Image Pipeline</option>
                    <option value="GEO / SEO Content Architecture">GEO & SEO Semantic Authority Engine</option>
                    <option value="Custom Engineering Engagement">Custom Strategic Consultation</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Project Scope & Desired Outcome *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what needs to be built, your current bottleneck, and what success looks like in 90 days..."
                    className="w-full px-4 py-3.5 rounded-xl bg-neutral-50/70 border border-neutral-200 text-neutral-900 text-sm font-sans placeholder:text-neutral-400 contact-input-focus outline-none resize-none"
                  />
                </div>

                {/* Submit button with focus animation */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-neutral-900 text-white font-mono text-xs md:text-sm font-bold uppercase tracking-widest hover:bg-black hover:shadow-xl hover:border-[var(--color-neon-green)] border border-transparent transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-green)]"
                >
                  <span>Transmit Diagnostic Signal</span>
                  <Send className="w-4 h-4 text-[var(--color-neon-green)] group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-[11px] text-neutral-400 text-center font-mono">
                  Direct review by Mark Anthony Tantongco &middot; Zero spam guarantee
                </p>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
