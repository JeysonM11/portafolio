"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;

      setScrollProgress(scrolled);
      ticking = false;
    };

    const requestUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    return () => window.removeEventListener("scroll", requestUpdate);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-zinc-900 z-[100]">
      <div
        className="h-full bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500 transition-all duration-150 shadow-lg shadow-primary-500/50"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
