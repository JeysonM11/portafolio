"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    let ticking = false;

    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
      ticking = false;
    };

    const requestToggle = () => {
      if (!ticking) {
        requestAnimationFrame(toggleVisibility);
        ticking = true;
      }
    };

    window.addEventListener("scroll", requestToggle, { passive: true });
    return () => window.removeEventListener("scroll", requestToggle);
  }, []);

  const scrollToTop = () => {
    // Usar scrollTo nativo - más eficiente que setInterval
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: isMobile ? 0.8 : 0, rotate: isMobile ? 0 : -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: isMobile ? 0.8 : 0, rotate: isMobile ? 0 : 180 }}
          transition={{ duration: isMobile ? 0.2 : 0.3, type: isMobile ? "tween" : "spring", stiffness: 200 }}
          whileHover={!isMobile ? { scale: 1.1, y: -5 } : {}}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-primary-600 hover:bg-primary-500 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center group"
          aria-label="Volver arriba"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
