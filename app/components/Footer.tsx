"use client";

import Image from "next/image";
import FadeUp from "./FadeUp";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-8 pb-10 md:pt-10 md:pb-14 text-[#5C1428] border-t border-[#7A2035]/25 select-none bg-[#FAF6F0]">

      {/* Ganesh Ji & Floral Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/Images/ganeshji.jpg"
          alt="Ganesh Ji Background"
          fill
          priority
          className="object-cover object-center opacity-90"
        />
      </div>

      {/* Ambient Warm Golden Glow Overlay */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-[#D4AF37]/10 blur-[100px] pointer-events-none" />

      <div className="relative z-20 mx-auto max-w-4xl px-6 text-center">

        {/* Logo - Compact & Visible */}
        <FadeUp delay={0.1}>
          <div className="relative w-16 h-16 md:w-24 md:h-24 mx-auto transition-transform duration-700 hover:scale-105">
            <Image
              src="/Images/logo/vr-logo.png"
              alt="VR Logo"
              fill
              sizes="(max-width: 768px) 64px, 96px"
              priority
              className="object-contain drop-shadow-[0_3px_8px_rgba(122,32,53,0.2)] animate-[bounce_4s_ease-in-out_infinite]"
            />
          </div>
        </FadeUp>

        {/* Top Diamond Divider */}
        <FadeUp delay={0.2}>
          <div className="mx-auto mt-1 flex items-center justify-center gap-3">
            <div className="h-px w-10 md:w-14 bg-gradient-to-r from-transparent to-[#7A2035]/50" />
            <span className="text-[#7A2035] text-[9px]">◆</span>
            <div className="h-px w-10 md:w-14 bg-gradient-to-l from-transparent to-[#7A2035]/50" />
          </div>
        </FadeUp>

        {/* Names */}
        <FadeUp delay={0.3}>
          <h2 className="mt-2 font-serif text-2xl md:text-3xl text-[#5C1428] tracking-wide font-medium">
            Vaibhav
          </h2>

          <div className="font-serif text-base md:text-lg text-[#7A2035] italic leading-none">
            &
          </div>

          <h2 className="mt-0.5 font-serif text-2xl md:text-3xl text-[#5C1428] tracking-wide font-medium">
            Ruchita
          </h2>

          <p className="mt-2 uppercase tracking-[0.35em] text-[10px] md:text-xs text-[#7A2035] font-semibold">
            24 • 25 January 2027
          </p>
        </FadeUp>

        {/* Quote as Normal Text (Box Removed) */}
        <FadeUp delay={0.4}>
          <p className="mx-auto mt-2.5 max-w-lg font-serif text-xs md:text-sm leading-relaxed text-[#5C1428] italic font-medium px-4">
            Thank you for being a part of our journey. Your love, blessings and presence will make our celebration truly unforgettable.
          </p>
        </FadeUp>

        {/* Bottom Elements */}
        <FadeUp delay={0.5}>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#7A2035]/40" />
            <span className="text-[#7A2035] text-[9px] tracking-widest">✦ ❦ ✦</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#7A2035]/40" />
          </div>

          <p className="mt-2 text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#7A2035] font-sans font-bold">
            With Love • Vaibhav & Ruchita
          </p>

          <div className="mt-1">
            <p className="text-[10px] md:text-xs text-[#5C1428] font-sans font-semibold">
              Made with ❤️ for our Family & Friends
            </p>
          </div>
        </FadeUp>

      </div>

    </footer>
  );
}