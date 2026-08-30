"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const links = [
    ["HOME", "#home"],
    ["CELEBRATIONS", "#celebrations"],
    ["COUNTDOWN", "#countdown"],
    ["GALLERY", "#gallery"],
    ["VENUE", "#venue"],
    ["RSVP", "#rsvp"],
  ];

  return (
    <>
      <header
        className={`
          fixed
          top-0
          left-0
          w-full
          z-50
          transition-all
          duration-700
          will-change-[padding]
          ${scrolled ? "py-3" : "py-6"}
        `}
      >
        <div
          className={`
            mx-auto
            max-w-7xl
            flex
            items-center
            justify-between
            px-6
            md:px-10
            transition-all
            duration-700
            ease-in-out
            will-change-[transform,background-color,padding,border-radius]

            ${
              scrolled
                ? "backdrop-blur-md bg-[#FAF6F0]/90 border border-[#7A2035]/20 shadow-[0_8px_30px_rgba(122,32,53,0.12)] rounded-full py-2.5 px-6 scale-[0.98]"
                : "bg-transparent"
            }
          `}
        >
          {/* Logo & Title */}
          <a
            href="#home"
            className="flex items-center gap-3.5 md:gap-5 shrink-0 group select-none"
          >
            {/* Logo Wrapper with Contrast Glow & Dark Filter */}
            <div className="relative flex items-center justify-center p-1 rounded-full bg-[#7A2035]/15 backdrop-blur-sm border border-[#7A2035]/20">
              <div className="absolute inset-0 rounded-full bg-[#7A2035]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Image
                src="/Images/logo/vr-logo.png"
                alt="VR Logo"
                width={1090}
                height={1090}
                priority
                /* Pure Maroon Tint filter applied so logo is 100% visible on light bg */
                className="w-8 sm:w-10 md:w-12 h-auto object-contain transition-transform duration-500 group-hover:scale-105 filter invert-[18%] sepia-[48%] saturate-[3545%] hue-rotate-[323deg] brightness-[88%] contrast-[95%]"
              />
            </div>

            <h1 className="font-serif text-sm sm:text-base md:text-xl tracking-[0.2em] text-[#5C1428] whitespace-nowrap font-semibold transition-colors duration-300 group-hover:text-[#7A2035]">
              THE RUBHAV STORY
            </h1>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="
                  relative
                  font-serif
                  text-xs lg:text-sm
                  tracking-[0.2em]
                  text-[#7A2035]
                  font-medium
                  transition-all
                  duration-300
                  hover:text-[#5C1428]

                  after:absolute
                  after:left-0
                  after:-bottom-1.5
                  after:h-[1.5px]
                  after:w-0
                  after:bg-[#7A2035]
                  after:transition-all
                  after:duration-300
                  hover:after:w-full
                "
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-[#F3D98D] p-2 focus:outline-none transition-transform duration-300 active:scale-95 cursor-pointer"
            aria-label="Open Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7 sm:h-8 sm:w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          fixed
          inset-0
          z-[999]
          bg-[#FAF6F0]/98
          backdrop-blur-2xl
          transition-all
          duration-500
          ease-in-out
          will-change-[opacity,visibility]

          ${
            menuOpen
              ? "opacity-100 visible pointer-events-auto"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
      >
        {/* Glow effect for Mobile Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/15 blur-[160px] pointer-events-none animate-pulse" />

        {/* Close Button */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute right-6 top-6 sm:right-8 sm:top-8 text-[#F3D98D] text-5xl focus:outline-none font-serif transition-transform duration-300 hover:rotate-95 cursor-pointer"
          aria-label="Close Menu"
        >
          ×
        </button>

        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-6 text-center select-none">
          <span
            className={`
              text-[#D4AF37] 
              text-xl 
              tracking-[0.4em] 
              mb-2 
              transition-all 
              duration-700 
              delay-100 
              will-change-[transform,opacity]
              ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            ✦ ❦ ✦
          </span>

          {links.map(([label, href], index) => {
            const delayClasses = [
              "delay-[150ms]",
              "delay-[200ms]",
              "delay-[250ms]",
              "delay-[300ms]",
              "delay-[350ms]",
              "delay-[400ms]",
            ];
            const delayClass = delayClasses[index] || "delay-[150ms]";

            return (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`
                  font-serif
                  text-2xl
                  sm:text-3xl
                  tracking-[0.2em]
                  text-[#5C1428]
                  transition-all
                  duration-500
                  hover:text-[#7A2035]
                  hover:scale-105
                  transform
                  will-change-[transform,opacity]
                  ${delayClass}
                  ${
                    menuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }
                `}
              >
                {label}
              </a>
            );
          })}

          <div
            className={`
              mt-4 
              h-px 
              w-24 
              bg-gradient-to-r 
              from-transparent 
              via-[#D4AF37]/60 
              to-transparent 
              transition-all 
              duration-700 
              delay-500 
              will-change-[transform,opacity]
              ${menuOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}
            `}
          />
        </div>
      </div>
    </>
  );
}