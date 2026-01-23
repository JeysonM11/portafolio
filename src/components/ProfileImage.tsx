"use client";

import { useState } from "react";

export default function ProfileImage() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex-shrink-0">
      <div className="relative w-56 h-72 lg:w-72 lg:h-96 group">
        {/* Subtle glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-cyan-500/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Image container - seamless with background */}
        <div className="relative w-full h-full overflow-hidden">
          {/* Profile image */}
          {!imageError ? (
            <img 
              src="/assets/profile.jpg" 
              alt="Jeyson Miranda" 
              className="relative w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              style={{
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)'
              }}
              loading="eager"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <span className="text-6xl font-bold bg-gradient-to-br from-primary-500 to-cyan-500 bg-clip-text text-transparent">
                JM
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
