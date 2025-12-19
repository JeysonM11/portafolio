"use client";

import { useState } from "react";

export default function ProfileImage() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex-shrink-0">
      <div className="relative w-64 h-64 lg:w-80 lg:h-80">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full opacity-30 blur-2xl animate-pulse"></div>
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-zinc-800 bg-zinc-900">
          {!imageError ? (
            <img 
              src="/assets/profile.jpg" 
              alt="Jeyson Miranda" 
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-zinc-700">
              JM
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
