"use client";
import React, { useState, useEffect } from "react";

export default function SpinningLogo({ size = "md", showText = true, staticMode = false }) {
  const [showLion, setShowLion] = useState(false);
  const [mSrc, setMSrc] = useState("/logo-m.png");
  const [lionSrc, setLionSrc] = useState("/logo-lion.png");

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
      <div className="inline-flex flex-col items-center justify-center select-none">
        <div
          className={`relative ${dimensions} rounded-full overflow-hidden border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.35)] bg-black`}
        >
          <img
            src={mSrc}
            onError={() => setMSrc("/logo-lion.png")}
            alt="Maynard's Store Signature"
            className="w-full h-full object-cover scale-[1.15]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => setShowLion((prev) => !prev)}
      className="inline-flex items-center gap-3 cursor-pointer group select-none"
    >
      <style>{`
        @keyframes maynardCoinSpin {
          0%, 30% { transform: rotateY(0deg); }
          50%, 80% { transform: rotateY(180deg); }
          100% { transform: rotateY(360deg); }
        }
        .maynard-coin-box {
          perspective: 1000px;
          -webkit-perspective: 1000px;
        }
        .maynard-coin-rotator {
          transform-style: preserve-3d;
          -webkit-transform-style: preserve-3d;
          animation: maynardCoinSpin 7s ease-in-out infinite;
        }
        .maynard-face {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .maynard-back {
          transform: rotateY(180deg);
          -webkit-transform: rotateY(180deg);
        }
      `}</style>

      <div className={`relative ${dimensions} maynard-coin-box shrink-0`}>
        <div className="w-full h-full relative maynard-coin-rotator">
          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden maynard-face maynard-back border border-[#D4AF37]/60 shadow-[0_0_22px_rgba(212,175,55,0.65)] bg-black">
            <img
              src={mSrc}
              onError={() => setMSrc("/logo-lion.png")}
              alt="Maynard's Store"
              className="w-full h-full object-cover scale-[1.15]"
            />
          </div>

          <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden maynard-face maynard-back border border-[#D4AF37]/60 shadow-[0_0_22px_rgba(212,175,55,0.65)] bg-black">
            <img
              src={lionSrc}
              onError={() => setLionSrc("/logo-m.png")}
              alt="Maynard's Store Royal Lion"
              className="w-full h-full object-cover scale-[1.28]"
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
