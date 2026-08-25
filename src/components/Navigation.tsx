import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('impact');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'impact', label: 'Impact' },
    { id: 'clarity', label: 'Clarity' },
    { id: 'process', label: 'Process' },
    { id: 'proof', label: 'Proof' },
    { id: 'trust', label: 'Trust' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setIsScrolled(scrollPos > 40);

      // Determine active section and dynamically update document title
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const threshold = scrollPos + window.innerHeight / 3;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= threshold) {
          const activeId = sections[i].id;
          setActiveSection(activeId);
          document.title = `Mark Anthony Tantongco | ${sections[i].label}`;
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 shadow-lg py-3.5' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo / Brand Marker */}
        <button 
          onClick={() => scrollTo('impact')}
          className="flex items-center gap-2 font-display font-black text-xl tracking-tighter text-white hover:opacity-80 transition-opacity focus:outline-none"
        >
          <span className="text-white">M<span className="text-[var(--color-neon-green)]">A</span>T</span>
          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-neutral-800 text-[var(--color-neon-green)] border border-neutral-700/60 hidden sm:inline-block">
            2026
          </span>
        </button>
        
        {/* Desktop Centered Menu */}
        <div className="hidden md:flex items-center gap-1 bg-neutral-900/90 backdrop-blur-md px-2 py-1.5 rounded-full border border-neutral-800 shadow-inner">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={`relative px-4 py-1.5 text-xs font-mono font-medium rounded-full transition-colors ${
                activeSection === section.id 
                  ? 'text-black font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-full bg-[var(--color-neon-green)] -z-10 shadow-[0_0_12px_rgba(204,255,0,0.4)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {section.label}
            </button>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => scrollTo('contact')}
            className="px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-[var(--color-neon-green)] transition-all shadow-sm flex items-center gap-1"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          aria-label="Toggle mobile navigation menu"
          className="md:hidden p-2 rounded-xl bg-neutral-900 text-neutral-300 hover:text-white border border-neutral-800 focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-green)]" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 right-0 bg-neutral-950 border-b border-neutral-800 shadow-2xl p-6 md:hidden flex flex-col gap-2"
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className={`w-full px-4 py-3 text-left font-mono text-sm rounded-xl transition-colors flex items-center justify-between ${
                    activeSection === section.id
                      ? 'bg-neutral-800 text-[var(--color-neon-green)] font-bold'
                      : 'text-neutral-300 hover:bg-neutral-900'
                  }`}
                >
                  <span>{section.label}</span>
                  {activeSection === section.id && (
                    <span className="w-2 h-2 rounded-full bg-[var(--color-neon-green)]" />
                  )}
                </button>
              ))}

              <div className="pt-4 border-t border-neutral-800 mt-2">
                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full py-3 rounded-xl bg-[var(--color-neon-green)] text-black font-mono text-xs uppercase tracking-widest font-bold text-center"
                >
                  Initiate Diagnosis &rarr;
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
};
