"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Venue() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Falling Rose Petals Canvas Animation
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
        this.size = Math.random() * 5 + 3; // Delicate petal size
        this.speedY = Math.random() * 1.2 + 0.5;
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.5;
        this.angle = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 0.02;

        // Royal Rose and Golden Petal Shades
        const colors = ["#D4AF37", "#E9C46A", "#E8B4B8", "#F3D98D", "#D8A7B1", "#FF6B6B"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.7 + 0.3;
      }

      update() {
        this.y += this.speedY;
        this.x += Math.sin(this.y * 0.01) + this.speedX;
        this.angle += this.spin;

        if (this.y > height + 20) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle);
        context.globalAlpha = Math.max(0, Math.min(1, this.alpha));
        context.fillStyle = this.color;
        context.shadowColor = "#D4AF37";
        context.shadowBlur = 6;

        context.beginPath();
        context.ellipse(0, 0, this.size, this.size * 1.8, Math.PI / 4, 0, 2 * Math.PI);
        context.fill();
        context.restore();
      }
    }

    const petals: Petal[] = Array.from({ length: 25 }, () => new Petal());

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
    <section
      id="venue"
      className="relative overflow-hidden py-24 bg-[#4A0404] text-[#FAF9F6] select-none"
    >
      {/* Celebration Matched Royal Red Vibrant Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8B0000] via-[#4A0404] to-[#2B0202]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#D4AF37]/20 blur-[170px] pointer-events-none" />

      {/* Falling Rose Petals Canvas Layer - Moved to Foreground (z-30) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-30"
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center">
          <span className="text-[#D4AF37] text-xl tracking-[0.4em] drop-shadow">
            ✦ ❦ ✦
          </span>

          <p className="mt-3 uppercase tracking-[0.5em] text-xs sm:text-sm text-[#F3D98D] font-medium drop-shadow-md">
            Venue
          </p>

          <h2 className="mt-4 font-serif text-4xl md:text-6xl text-[#FAF9F6] tracking-wide font-light drop-shadow-md">
            Join Us In Ajmer
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="text-[#D4AF37] text-xs">◆</span>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Image Container with Royal Border */}
          <div className="relative overflow-hidden rounded-[40px] border border-[#D4AF37]/40 bg-[#610808]/70 backdrop-blur-3xl shadow-[0_35px_120px_rgba(0,0,0,0.7)] group">
            <Image
              src="/Images/venue.jpg"
              alt="Ajmer Bagh"
              width={900}
              height={700}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

            {/* Corner Motifs on Image */}
            <span className="absolute top-4 left-4 text-[#D4AF37]/70 text-2xl font-serif pointer-events-none">
              ❦
            </span>
            <span className="absolute top-4 right-4 text-[#D4AF37]/70 text-2xl font-serif rotate-90 pointer-events-none">
              ❦
            </span>
            <span className="absolute bottom-4 left-4 text-[#D4AF37]/70 text-2xl font-serif -rotate-90 pointer-events-none">
              ❦
            </span>
            <span className="absolute bottom-4 right-4 text-[#D4AF37]/70 text-2xl font-serif rotate-180 pointer-events-none">
              ❦
            </span>
          </div>

          {/* Glassmorphic Royal Red Card */}
          <div className="relative rounded-[40px] border border-[#D4AF37]/40 bg-[#610808]/70 backdrop-blur-3xl p-8 sm:p-12 shadow-[0_35px_120px_rgba(0,0,0,0.7)]">
            {/* Corner Motifs */}
            <span className="absolute top-5 left-5 text-[#D4AF37]/60 text-2xl font-serif">
              ❦
            </span>
            <span className="absolute top-5 right-5 text-[#D4AF37]/60 text-2xl font-serif rotate-90">
              ❦
            </span>
            <span className="absolute bottom-5 left-5 text-[#D4AF37]/60 text-2xl font-serif -rotate-90">
              ❦
            </span>
            <span className="absolute bottom-5 right-5 text-[#D4AF37]/60 text-2xl font-serif rotate-180">
              ❦
            </span>

            <p className="uppercase tracking-[0.35em] text-xs sm:text-sm text-[#F3D98D] font-medium drop-shadow-md">
              Wedding Venue
            </p>

            <h3 className="mt-3 font-serif text-4xl sm:text-5xl text-[#FAF9F6] font-light tracking-wide drop-shadow-md">
              Ajmer Bagh
            </h3>

            <p className="mt-6 font-serif text-base sm:text-lg text-[#FAF9F6]/95 leading-relaxed font-light italic drop-shadow-md">
              We warmly invite you to celebrate our wedding amidst the elegance
              of Ajmer Bagh, where every corner will be filled with love,
              laughter and unforgettable memories.
            </p>

            <div className="mt-8 space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <span className="text-xl text-[#D4AF37]">📍</span>
                <div>
                  <p className="font-serif text-lg text-[#F3D98D] font-medium drop-shadow-md">
                    Location
                  </p>
                  <p className="font-sans text-sm sm:text-base text-[#FAF9F6]/90 font-light">
                    Ajmer Bagh, Ajmer, Rajasthan
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-start gap-4">
                <span className="text-xl text-[#D4AF37]">🗓️</span>
                <div>
                  <p className="font-serif text-lg text-[#F3D98D] font-medium drop-shadow-md">
                    Wedding Dates
                  </p>
                  <p className="font-sans text-sm sm:text-base text-[#FAF9F6]/90 font-light">
                    24 & 25 January 2027
                  </p>
                </div>
              </div>
            </div>

            {/* Solid Golden Theme Matched Button */}
            <a
              href="https://maps.app.goo.gl/dd96LegbN69FmPDH6"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-8
                w-full
                inline-flex
                items-center
                justify-center
                gap-2.5
                rounded-full
                bg-gradient-to-r
                from-[#D4AF37]
                via-[#E9C46A]
                to-[#D4AF37]
                px-8
                py-4
                shadow-[0_6px_25px_rgba(212,175,55,0.4)]
                transition-all
                duration-500
                hover:scale-[1.02]
                hover:shadow-[0_10px_35px_rgba(212,175,55,0.7)]
                cursor-pointer
                group/btn
              "
            >
              {/* Custom Map Pin SVG Icon (Dark Theme Color) */}
              <svg 
                className="w-5 h-5 text-[#3D0202] transition-transform duration-300 group-hover/btn:scale-110" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>

              <span className="
                font-serif
                text-sm
                sm:text-base
                tracking-[0.2em]
                font-semibold
                text-[#3D0202]
              ">
                Open in Google Maps
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}