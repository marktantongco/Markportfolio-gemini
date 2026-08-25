/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { TransitionBanner } from './components/TransitionBanner';
import { ClaritySection } from './components/ClaritySection';
import { ProcessSection } from './components/ProcessSection';
import { ProofSection } from './components/ProofSection';
import { TrustSection } from './components/TrustSection';
import { ContactSection } from './components/ContactSection';
import { BackToTop } from './components/BackToTop';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Smooth section-to-section reveal animations using GSAP ScrollTrigger
    const sections = ['#clarity', '#process', '#proof', '#trust', '#contact'];
    
    sections.forEach((secId) => {
      const el = document.querySelector(secId);
      if (el) {
        gsap.fromTo(
          el,
          { opacity: 0.9, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-brutal-black)] font-sans selection:bg-[var(--color-neon-green)] selection:text-black">
      <Navigation />
      
      <main>
        {/* Aggressive Neo-Brutalist Zone */}
        <HeroSection />
        
        {/* Defined Tonal & Visual Transition Bridge */}
        <TransitionBanner />
        
        {/* Clean, Conversion-Focused Strategic Sections */}
        <ClaritySection />
        <ProcessSection />
        <ProofSection />
        <TrustSection />
        <ContactSection />
      </main>

      <BackToTop />
      
      <footer className="bg-neutral-950 text-neutral-400 py-12 text-sm font-mono border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-wider">MARK ANTHONY TANTONGCO</span>
            <span className="text-neutral-600">&middot;</span>
            <span className="text-[var(--color-neon-green)]">AI CREATIVE TECHNOLOGIST</span>
          </div>
          <p className="text-neutral-500 text-xs">
            &copy; {new Date().getFullYear()} Mark Anthony Tantongco. All systems nominal.
          </p>
        </div>
      </footer>
    </div>
  );
}
