"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import FadeUp from "./FadeUp";

export default function Venue() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Gentle Falling Petals Canvas Animation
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

    window.addEventListener("resize", handleResize);

    class Petal {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      angle: number;
      spin: number;
      color: string;
      alpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.size = Math.random() * 4 + 2.5;
        this.speedY = Math.random() * 1.2 + 0.6;
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.4;
        this.angle = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 0.02;

        const colors = ["#D4AF37", "#E6C280", "#E8B4B8", "#F3D98D", "#D8A7B1", "#7A2035"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.6 + 0.3;
      }

      update() {
        this.y += this.speedY;
        this.x += Math.sin(this.y * 0.01) + this.speedX;
        this.angle += this.spin;

        if (this.y > height) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle);
        context.globalAlpha = this.alpha;
        context.fillStyle = this.color;

        context.beginPath();
        context.ellipse(0, 0, this.size, this.size * 1.8, Math.PI / 4, 0, 2 * Math.PI);
        context.fill();
        context.restore();
      }
    }

    const petals: Petal[] = Array.from({ length: 40 }, () => new Petal());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      petals.forEach((p) => {
        p.update();
        p.draw(ctx);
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
    <div id="venue" className="relative w-full select-none bg-[#FAF6F0]">
      {/* Falling Petals Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      <section className="relative min-h-screen pt-12 sm:pt-16 pb-8 px-4 flex flex-col justify-start items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/Images/mehendiimage.jpg"
          alt="Venue Background"
          fill
          priority
          className="object-cover object-center"
        />

        <FadeUp delay={0.2}>
          <div className="relative z-20 mx-auto max-w-sm w-full flex flex-col items-center text-center px-4">
            
            {/* Header Section */}
            <div className="mb-4 space-y-1 flex flex-col items-center">
              <p className="uppercase tracking-[0.25em] text-[10px] text-[#7A2035] font-semibold drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                Wedding Venue
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#5C1428] font-medium tracking-wide drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)]">
                Join Us In Ajmer
              </h2>
              
              {/* Divider Motif */}
              <div className="pt-1 flex items-center justify-center gap-2">
                <div className="h-px w-12 bg-[#7A2035]/40" />
                <span className="text-[#7A2035] text-[9px]">❖</span>
                <div className="h-px w-12 bg-[#7A2035]/40" />
              </div>
            </div>

            {/* Date Pill Tag */}
            <div className="mb-3">
              <span className="inline-block px-4 py-1 rounded-full border border-[#7A2035]/30 bg-[#FAF6F0]/80 text-[#7A2035] uppercase tracking-[0.15em] text-[10px] font-semibold shadow-xs">
                24 & 25 January 2027
              </span>
            </div>

            {/* Main Title */}
            <h3 className="mb-6 font-serif text-2xl sm:text-3xl text-[#5C1428] font-medium drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
              Ajmer Bagh
            </h3>

            {/* Location & Description Block */}
            <div className="space-y-2 w-full flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#7A2035] font-semibold flex items-center gap-1">
                ❖ Location
              </span>
              
              <h4 className="font-serif text-lg text-[#5C1428] font-medium drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                Ajmer Bagh, Ajmer, Rajasthan
              </h4>

              <p className="text-[12px] text-[#5C1428]/90 font-light leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                We warmly invite you to celebrate our wedding amidst the elegance of Ajmer Bagh, where every corner will be filled with love and laughter.
              </p>
            </div>

            {/* Google Maps Button */}
            <div className="mt-6">
              <a
                href="https://maps.app.goo.gl/dd96LegbN69FmPDH6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#7A2035] text-[#FAF6F0] text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 hover:bg-[#5C1428] shadow-lg active:scale-95"
              >
                <span>📍</span> Open in Google Maps
              </a>
            </div>

          </div>
        </FadeUp>
      </section>
    </div>
  );
}