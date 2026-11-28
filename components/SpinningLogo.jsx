"use client";
import React from "react";

export default function SpinningLogo() {
  return (
    <div className="flex items-center gap-3 cursor-pointer group select-none">
      <div className="relative w-12 h-12 sm:w-14 sm:h-14 [perspective:1000px]">
        <div className="w-full h-full relative [transform-style:preserve-3d] animate-[royalCoinSpin_7s_ease-in-out_infinite] group-hover:[animation-play-state:paused]">
          
          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden [backface-visibility:hidden] border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.45)] bg-black">
            <img
              src="/logo-m.png"
              alt="Maynard's Store"
              className="w-full h-full object-cover scale-[1.15]"
            />
          </div>

          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden [transform:rotateY(180deg)] [backface-visibility:hidden] border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.65)] bg-black">
            <img
              src="/logo-lion.png"
              alt="Maynard's Store Royal Lion"
              className="w-full h-full object-cover scale-[1.15]"
            />
          </div>

        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-base sm:text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F9E29C] to-[#AA7C11]">
          MAYNARD&apos;S STORE
        </span>
        <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-zinc-400 uppercase">
          Exclusive Edition
        </span>
      </div>

      <style jsx>{`
        @keyframes royalCoinSpin {
          0%, 35% {
            transform: rotateY(0deg);
          }
          50%, 85% {
            transform: rotateY(180deg);
          }
          100% {
            transform: rotateY(360deg);
          }
        }
      `}</style>
    </div>
  );
}
