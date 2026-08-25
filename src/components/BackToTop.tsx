import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-8 right-8 z-40 p-3.5 rounded-2xl bg-gray-900 text-white shadow-xl hover:bg-black hover:shadow-2xl hover:border-[var(--color-neon-green)] border border-gray-700/60 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-green)]"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 text-[var(--color-neon-green)] transition-transform duration-200" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
