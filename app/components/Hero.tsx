"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Falling Hearts Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    class Heart {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      spin: number;
      spinSpeed: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 4 + 2;
        this.speedY = Math.random() * 0.8 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.spin = Math.random() * Math.PI * 2;
        this.spinSpeed = (Math.random() - 0.5) * 0.02;

        // Royal Champagne & Antique Gold Heart Palette
        const colors = ["#D4AF37", "#F3D98D", "#FFF0BE", "#E9C46A", "#FFFFFF"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.02) * 0.3;
        this.spin += this.spinSpeed;

        if (this.y > height + 20) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.spin);
        context.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        context.fillStyle = this.color;
        context.shadowColor = "#D4AF37";
        context.shadowBlur = 8;

        context.beginPath();
        const r = this.size;
        context.moveTo(0, r / 2);
        context.bezierCurveTo(-r, -r / 2, -r * 1.5, r / 2, 0, r * 1.5);
        context.bezierCurveTo(r * 1.5, r / 2, r, -r / 2, 0, r / 2);
        context.closePath();
        context.fill();
        
        context.restore();
      }
    }

    const hearts: Heart[] = Array.from({ length: 20 }, () => new Heart());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      hearts.forEach((h) => {
        h.update();
        h.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#0A0510] select-none"
    >
      {/* Background Image - Clean & Without Color Tint */}
      <Image
        src="/Images/hero.jpg"
        alt="Ruchita & Vaibhav"
        fill
        priority
        className="object-cover object-[80%_center] sm:object-[75%_center] md:object-center"
      />

      {/* Neutral Dark Gradient Behind Text Only */}
      <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-[#0A0510]/80 via-[#0A0510]/30 to-transparent pointer-events-none" />

      {/* Bottom Gradient Shadow for Blessings readability */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A0510]/95 via-[#0A0510]/50 to-transparent pointer-events-none z-[5]" />

      {/* Falling Golden Hearts Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[6]"
      />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-start pt-16 sm:pt-20 md:pt-24 pb-28">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
          <div className="max-w-lg lg:max-w-xl">
            {/* Top Ornamental Flourish */}
            <div className="flex items-center gap-2 mb-1 text-[#D4AF37] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              <span className="text-xs">✦ ❦ ✦</span>
            </div>

            {/* Couple Names */}
            <h1 className="font-serif leading-[1.0] text-[#FAF9F6] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
              <span className="block text-4xl sm:text-5xl md:text-6xl font-light tracking-wide">
                Ruchita
              </span>

              <span className="block text-xl sm:text-2xl text-[#D4AF37] font-serif italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                &
              </span>

              <span className="block text-4xl sm:text-5xl md:text-6xl font-light tracking-wide">
                Vaibhav
              </span>
            </h1>

            {/* Divider */}
            <div className="my-2 flex items-center gap-3">
              <div className="h-px w-20 sm:w-28 bg-gradient-to-r from-[#D4AF37] to-transparent opacity-80" />
              <span className="text-[#D4AF37] text-xs drop-shadow">◆</span>
            </div>

            {/* Date */}
            <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] md:tracking-[0.35em] text-[#F3D98D] font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              24 • 25 January 2027
            </p>
          </div>
        </div>
      </div>

      {/* Parents' Blessings */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-center w-full max-w-md px-4">
        <p className="font-serif italic text-[11px] sm:text-xs text-[#F3D98D] mb-1 font-light drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          With the blessings of
        </p>
        <div className="space-y-[2px] text-[10px] sm:text-xs text-[#FAF9F6]/95 font-light tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
          <p>Prabha Mathur & Late Shri Narendra Narayan Mathur</p>
          <p className="text-[9px] text-[#D4AF37]">• & •</p>
          <p>Vidhi Tandon & Vikas Tandon</p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce text-[#D4AF37] z-10 drop-shadow">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 opacity-90"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}