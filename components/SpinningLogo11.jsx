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
      ? "w-14 h-14 sm:w-16 sm:h-16"
      : "w-12 h-12 sm:w-14 sm:h-14";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative ${dimensions} rounded-full overflow-hidden border border-[#D4AF37]/60 shadow-[0_0_16px_rgba(212,175,55,0.4)] bg-black shrink-0`}
      >
        <img
          src="/logo-m.png"
          alt="Maynard's Store"
          className={`absolute inset-0 w-full h-full object-cover scale-[1.12] transition-all duration-700 ease-in-out ${
            !staticMode && showLion ? "opacity-0 scale-95" : "opacity-100 scale-[1.12]"
          }`}
        />

        {!staticMode && (
          <img
            src="/logo-lion.png"
            alt="Maynard's Store Royal Lion"
            className={`absolute inset-0 w-full h-full object-cover scale-[1.12] transition-all duration-700 ease-in-out ${
              showLion ? "opacity-100 scale-[1.12]" : "opacity-0 scale-95"
            }`}
          />
        )}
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
