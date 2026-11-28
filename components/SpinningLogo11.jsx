"use client";
import React, { useState, useEffect } from "react";

export default function SpinningLogo({ size = "md", showText = true, staticMode = false }) {
  const [showLion, setShowLion] = useState(false);

  useEffect(() => {
    if (staticMode) return;
    const interval = setInterval(() => {
      setShowLion((prev) => !prev);
    }, 3500);
    return () => clearInterval(interval);
  }, [staticMode]);

  const dimensions =
    size === "lg"
      ? "w-16 h-16 sm:w-20 sm:h-20"
      : "w-12 h-12 sm:w-14 sm:h-14";

  if (staticMode) {
    return (
      <div className="inline-flex items-center justify-center select-none">
        <div className={`relative ${dimensions} rounded-full overflow-hidden border border-[#D4AF37]/60 shadow-[0_0_20px_rgba(212,175,55,0.45)] bg-black`}>
          <img
            src="/logo-m.png"
            alt="Maynard's Store"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/logo-lion.png";
            }}
            className="w-full h-full object-cover scale-[1.12]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 cursor-pointer group select-none">
      <div
        onClick={() => setShowLion((prev) => !prev)}
        className={`relative ${dimensions} rounded-full overflow-hidden border border-[#D4AF37]/60 shadow-[0_0_20px_rgba(212,175,55,0.5)] bg-black shrink-0`}
      >
        <img
          src="/logo-m.png"
          alt="Maynard's Store Monogram"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/logo-lion.png";
          }}
          className={`absolute inset-0 w-full h-full object-cover scale-[1.12] transition-all duration-1000 ease-in-out ${
            showLion ? "opacity-0 rotate-180 scale-95" : "opacity-100 rotate-0 scale-[1.12]"
          }`}
        />

        <img
          src="/logo-lion.png"
          alt="Maynard's Store Royal Lion"
          className={`absolute inset-0 w-full h-full object-cover scale-[1.12] transition-all duration-1000 ease-in-out ${
            showLion ? "opacity-100 rotate-0 scale-[1.12]" : "opacity-0 -rotate-180 scale-95"
          }`}
        />
      </div>

      {showText && (
        <div className="flex flex-col text-right">
          <span className="text-base sm:text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F9E29C] to-[#AA7C11]">
            MAYNARD&apos;S STORE
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-zinc-400 uppercase">
            Exclusive Edition
          </span>
        </div>
      )}
    </div>
  );
}
