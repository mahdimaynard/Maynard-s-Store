"use client";
import React from "react";

export default function SpinningLogo({ size = "md", showText = true }) {
  const dimensions =
    size === "lg"
      ? "w-24 h-24 sm:w-28 sm:h-28"
      : "w-12 h-12 sm:w-14 sm:h-14";

  return (
    <div className="inline-flex items-center gap-3 cursor-pointer group select-none">
      <style>{`
        @keyframes maynardCoinSpin {
          0%, 32% { transform: rotateY(0deg); }
          50%, 82% { transform: rotateY(180deg); }
          100% { transform: rotateY(360deg); }
        }
        .maynard-coin-wrapper {
          perspective: 1000px;
        }
        .maynard-coin-inner {
          transform-style: preserve-3d;
          -webkit-transform-style: preserve-3d;
          animation: maynardCoinSpin 7s ease-in-out infinite;
        }
        .group:hover .maynard-coin-inner {
          animation-play-state: paused;
        }
        .maynard-coin-face {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .maynard-coin-back {
          transform: rotateY(180deg);
          -webkit-transform: rotateY(180deg);
        }
      `}</style>

      <div className={`relative ${dimensions} maynard-coin-wrapper shrink-0`}>
        <div className="w-full h-full relative maynard-coin-inner">
          {/* الوجه الأول: حرف MS - تكبير متطابق للحلقة */}
          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden maynard-coin-face border border-[#D4AF37]/60 shadow-[0_0_18px_rgba(212,175,55,0.45)] bg-black">
            <img
              src="/logo-m.png"
              alt="Maynard's Store"
              className="w-full h-full object-cover scale-[1.07]"
            />
          </div>

          {/* الوجه الثاني: الأسد الملكي - تعويض الهامش الخارجي ليطابق القطر 100% */}
          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden maynard-coin-face maynard-coin-back border border-[#D4AF37]/60 shadow-[0_0_24px_rgba(212,175,55,0.65)] bg-black">
            <img
              src="/logo-lion.png"
              alt="Maynard's Store Royal Lion"
              className="w-full h-full object-cover scale-[1.16]"
            />
          </div>
        </div>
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
