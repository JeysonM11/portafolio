"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollAnimationProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
  scale?: boolean;
  blur?: boolean;
}

const isMobileDevice = () => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
};

export default function ScrollAnimation({ 
  children, 
  delay = 0, 
  direction = "up",
  className = "",
  scale = false,
  blur = false
}: ScrollAnimationProps) {
  const isMobile = isMobileDevice();
  
  const directions = {
    up: { y: isMobile ? 20 : 60, x: 0 },
    down: { y: isMobile ? -20 : -60, x: 0 },
    left: { y: 0, x: isMobile ? 20 : 60 },
    right: { y: 0, x: isMobile ? -20 : -60 },
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directions[direction],
        scale: scale && !isMobile ? 0.8 : 1,
        filter: blur && !isMobile ? "blur(10px)" : "blur(0px)"
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        x: 0,
        scale: 1,
        filter: "blur(0px)"
      }}
      transition={{ 
        duration: isMobile ? 0.4 : 0.8, 
        delay: isMobile ? 0 : delay,
        ease: [0.25, 0.4, 0.25, 1],
        type: isMobile ? "tween" : "spring",
        stiffness: 100,
        damping: 15
      }}
      viewport={{ once: true, margin: "-50px", amount: isMobile ? 0.1 : 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
