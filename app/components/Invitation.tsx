"use client";

import { useState } from "react";
import Image from "next/image";

export default function Invitation({ onEnterWebsite }: { onEnterWebsite?: any }) {
  const [gateOpen, setGateOpen] = useState(false);
  const [cardExit, setCardExit] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const handleGateOpen = (e?: any) => {
    if (e && e.type === "touchstart") {
      e.preventDefault();
    }
    if (!gateOpen) {
      setGateOpen(true);
    }
  };

  const handleFinalOpen = (e?: any) => {
    if (e && e.type === "touchstart") {
      e.preventDefault();
    }
    setCardExit(true);

    setTimeout(() => {
      setIsRemoved(true);
      if (onEnterWebsite) onEnterWebsite();
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }, 1000);
  };

  if (isRemoved) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[999] overflow-y-auto overflow-x-hidden perspective-[1200px]
        transition-opacity duration-1000 select-none text-[#4A0404] font-serif
        ${cardExit ? "opacity-0 pointer-events-none" : "opacity-100"}
      `}
    >
      {/* Background Ganesh Ji Image Layer (Zero Blur, Crisp & Clear) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/Images/ganeshji.jpg"
          alt="Ganesh Ji Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Very light solid tint with NO blur whatsoever */}
        <div className="absolute inset-0 bg-[#FAF6EE]/35" />
      </div>

      {/* ================= CLEAN TEXT CONTENT ================= */}
      <div className="relative min-h-full w-full flex items-center justify-center px-4 py-10 md:px-6 md:py-16 z-20">
        <div
          className={`
            relative w-full max-w-xl text-center transition-all duration-1000 my-auto
            flex flex-col items-center justify-center px-4
            ${
              cardExit
                ? "scale-125 opacity-0"
                : gateOpen
                ? "scale-100 opacity-100"
                : "scale-90 opacity-0 pointer-events-none"
            }
          `}
        >
          {/* Top Om / Auspicious Motif */}
          <div className="relative z-10 text-[#8B0000] text-xs sm:text-sm tracking-[0.25em] drop-shadow-sm font-semibold">
            ✦ ‖ श्री गणेशाय नमः ‖ ✦
          </div>

          {/* Brand Heading */}
          <p className="relative z-10 mt-3 uppercase tracking-[0.35em] text-[11px] sm:text-xs text-[#8B0000] font-sans font-semibold">
            The Rubhav Story
          </p>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3 w-48">
            <div className="h-px w-full bg-gradient-to-r from-transparent to-[#8B0000]/50" />
            <span className="text-[#8B0000] text-xs">◆</span>
            <div className="h-px w-full bg-gradient-to-l from-transparent to-[#8B0000]/50" />
          </div>

          <p className="relative z-10 mt-4 text-xs sm:text-sm md:text-base text-[#4A0404] italic font-medium max-w-md">
            With the blessings of Lord Ganesha and our beloved elders, we invite you to the wedding festivities of
          </p>

          {/* Couple Names with Consistent Font Hierarchy */}
          <h1 className="relative z-10 mt-5 md:mt-6 leading-tight text-[#4A0404]">
            <span className="block text-3xl sm:text-5xl md:text-6xl font-semibold drop-shadow-sm">Vaibhav</span>
            <span className="text-[11px] sm:text-xs block text-[#8B0000] font-sans my-1.5 tracking-wider font-semibold">d/o Mrs. Prabha & Late Shri Narendra Narayan Mathur</span>
            <span className="my-1 block text-lg sm:text-xl text-[#8B0000] italic font-semibold">and</span>
            <span className="block text-3xl sm:text-5xl md:text-6xl font-semibold drop-shadow-sm">Ruchita</span>
            <span className="text-[11px] sm:text-xs block text-[#8B0000] font-sans mt-1.5 tracking-wider font-semibold">s/o Mrs. Vidhi & Mr. Vikas Tandon</span>
          </h1>

          {/* Wedding Date Pill */}
          <div className="mt-6 flex justify-center">
            <span className="inline-block px-6 py-2 rounded-full border border-[#8B0000]/40 bg-[#FAF6EE]/95 text-[#8B0000] font-sans uppercase tracking-[0.25em] text-xs sm:text-sm font-bold shadow-md">
              24 • 25 JANUARY 2027
            </span>
          </div>

          {/* TAP TO BEGIN BUTTON */}
          <div className="relative z-20 mt-8 w-full max-w-xs">
            <button
              onClick={handleFinalOpen}
              onTouchStart={handleFinalOpen}
              disabled={!gateOpen}
              className="
                group relative w-full overflow-hidden rounded-full
                bg-[#8B0000] text-[#FAF6EE] py-3.5 md:py-4
                font-sans text-xs font-bold tracking-[0.25em] uppercase
                transition-all duration-300 hover:bg-[#A31414]
                shadow-xl active:scale-95 cursor-pointer
                disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation
              "
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full pointer-events-none" />
              <span className="relative pointer-events-none">✦ TAP TO BEGIN ✦</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= GATES OVERLAY ================= */}
      <div className={`fixed inset-0 z-40 flex pointer-events-none`}>
        <div
          className={`
            w-1/2 h-full bg-gradient-to-r from-[#FAF6EE] via-[#F4EFE6] to-[#EAE3D5]
            border-r-2 sm:border-r-4 border-[#8B0000]/30 shadow-[20px_0_50px_rgba(74,4,4,0.15)]
            flex items-center justify-end pr-2 sm:pr-4 md:pr-10
            transition-transform duration-[1600ms] ease-[cubic-bezier(0.77,0,0.175,1)]
            ${gateOpen ? "-translate-x-full" : "translate-x-0"}
          `}
        />
        <div
          className={`
            w-1/2 h-full bg-gradient-to-l from-[#FAF6EE] via-[#F4EFE6] to-[#EAE3D5]
            border-l-2 sm:border-l-4 border-[#8B0000]/30 shadow-[-20px_0_50px_rgba(74,4,4,0.15)]
            flex items-center justify-start pl-2 sm:pl-4 md:pl-10
            transition-transform duration-[1600ms] ease-[cubic-bezier(0.77,0,0.175,1)]
            ${gateOpen ? "translate-x-full" : "translate-x-0"}
          `}
        />
      </div>

      {/* CENTER ROYAL LOCK BUTTON OVERLAY */}
      {!gateOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] pointer-events-auto">
          <div className="absolute w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full border border-[#8B0000]/30 animate-ping pointer-events-none duration-[2000ms]" />
          <div className="absolute w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-56 rounded-full border border-[#8B0000]/50 animate-pulse pointer-events-none" />

          <button
            onClick={handleGateOpen}
            onTouchStart={handleGateOpen}
            type="button"
            className="
              group relative flex flex-col items-center justify-center
              w-32 h-32 sm:w-36 sm:h-36 md:w-48 md:h-48 rounded-full
              border-2 sm:border-4 border-[#8B0000]
              bg-gradient-to-b from-[#8B0000] to-[#5A0202]
              shadow-[0_0_50px_rgba(139,0,0,0.4)]
              hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer
              touch-manipulation animate-[bounce_3s_ease-in-out_infinite]
            "
          >
            <div className="absolute inset-1 rounded-full border border-dashed border-[#FAF6EE]/60 animate-[spin_12s_linear_infinite] pointer-events-none" />

            <span className="text-2xl sm:text-3xl md:text-4xl text-[#FAF6EE] pointer-events-none drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">👑</span>
            <span className="mt-1 sm:mt-2 font-sans text-[10px] sm:text-[11px] md:text-xs tracking-[0.2em] md:tracking-[0.25em] text-[#FAF6EE] font-bold uppercase pointer-events-none">
              Open Gate
            </span>
            <span className="text-[#FAF6EE] text-[10px] sm:text-xs mt-0.5 pointer-events-none animate-pulse">✦</span>
          </button>
        </div>
      )}
    </div>
  );
}