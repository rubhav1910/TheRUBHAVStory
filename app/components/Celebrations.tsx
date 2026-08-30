"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import FadeUp from "./FadeUp";

const dayOne = [
  {
    time: "1:00 PM",
    title: "Ring Ceremony & Engagement",
    desc: "Exchanging rings and vows as our hearts lock in for forever.",
  },
  {
    time: "6:30 PM",
    title: "Sangeet Night",
    desc: "A magical night of rhythm, stellar moves, and joyous celebrations.",
  },
];

const weddingDay = [
  {
    time: "12:30 PM",
    title: "Haldi Ceremony",
    desc: "Drenched in golden turmeric, laughter, and familial blessings.",
  },
  {
    time: "6:30 PM",
    title: "Baraat & Mahurat",
    desc: "The groom's majestic royal procession arrives with pomp and beats.",
  },
  {
    time: "7:30 PM",
    title: "Reception",
    desc: "An exquisite evening feast celebrating our union with dear ones.",
  },
  {
    time: "Midnight",
    title: "Sacred Pheras",
    desc: "Taking seven holy rounds around the sacred fire for seven lifetimes.",
  },
];

export default function Celebrations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    const colors = ["#FFD700", "#D4AF37", "#E6C280", "#FF4500", "#FF1493", "#FFFFFF"];

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      decay: number;
      color: string;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
        this.color = color;
      }

      update() {
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vy += 0.03; // gravity
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = Math.max(0, this.alpha);
        context.fillStyle = this.color;
        context.shadowColor = this.color;
        context.shadowBlur = 6;
        context.beginPath();
        context.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    class Firework {
      x: number;
      y: number;
      targetY: number;
      speed: number;
      color: string;
      exploded: boolean;
      particles: Particle[];

      constructor() {
        this.x = Math.random() * (width - 100) + 50;
        this.y = height;
        this.targetY = Math.random() * (height * 0.5) + height * 0.1;
        this.speed = Math.random() * 3 + 4;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.exploded = false;
        this.particles = [];
      }

      update() {
        if (!this.exploded) {
          this.y -= this.speed;
          if (this.y <= this.targetY) {
            this.exploded = true;
            this.explode();
          }
        } else {
          this.particles.forEach((p) => p.update());
          this.particles = this.particles.filter((p) => p.alpha > 0);
        }
      }

      explode() {
        const count = 35 + Math.floor(Math.random() * 20);
        for (let i = 0; i < count; i++) {
          this.particles.push(new Particle(this.x, this.y, this.color));
        }
      }

      draw(context: CanvasRenderingContext2D) {
        if (!this.exploded) {
          context.save();
          context.fillStyle = this.color;
          context.shadowColor = "#FFD700";
          context.shadowBlur = 8;
          context.beginPath();
          context.arc(this.x, this.y, 2, 0, Math.PI * 2);
          context.fill();
          context.restore();
        } else {
          this.particles.forEach((p) => p.draw(context));
        }
      }
    }

    let fireworks: Firework[] = [];
    let timer = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      timer++;
      if (timer % 45 === 0) {
        fireworks.push(new Firework());
      }

      fireworks.forEach((fw) => {
        fw.update();
        fw.draw(ctx);
      });

      fireworks = fireworks.filter((fw) => !fw.exploded || fw.particles.length > 0);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div id="celebrations" className="relative w-full select-none bg-[#FAF6F0]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* ==================== PAGE 1: DAY ONE (SANGEET BACKGROUND) ==================== */}
      <section className="relative min-h-screen pt-10 sm:pt-14 pb-6 px-4 flex flex-col justify-start items-center overflow-hidden">
        <Image
          src="/Images/sangeetimage.jpg"
          alt="Sangeet Background"
          fill
          priority
          className="object-cover object-center"
        />

        <FadeUp delay={0.2}>
          <div className="relative z-20 mx-auto max-w-md w-full flex flex-col items-center text-center px-4">
            
            {/* Top Header */}
            <div className="mb-2 space-y-0.5">
              <p className="uppercase tracking-[0.25em] text-[10px] text-[#7A2035] font-semibold drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                Wedding Itinerary
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#5C1428] font-medium tracking-wide drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)]">
                The Celebration Awaits
              </h2>
              <div className="mx-auto pt-0.5 flex items-center justify-center gap-2">
                <div className="h-px w-10 bg-[#7A2035]/40" />
                <span className="text-[#7A2035] text-[8px]">❖</span>
                <div className="h-px w-10 bg-[#7A2035]/40" />
              </div>
            </div>

            {/* Date Tag */}
            <div className="mb-4">
              <span className="inline-block px-3 py-0.5 rounded-full border border-[#7A2035]/30 bg-[#FAF6F0]/70 text-[#7A2035] uppercase tracking-[0.15em] text-[9px] font-semibold">
                24 January 2027
              </span>
              <h3 className="mt-1 font-serif text-lg sm:text-xl text-[#5C1428] font-medium drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                Day One
              </h3>
            </div>

            {/* Day 1 Events */}
            <div className="space-y-3 w-full max-w-xs">
              {dayOne.map((event, index) => (
                <div key={index} className="space-y-0.5">
                  <span className="inline-block text-[9px] uppercase tracking-[0.2em] text-[#7A2035] font-semibold">
                    ❖ {event.time}
                  </span>
                  <h4 className="font-serif text-base text-[#5C1428] font-medium drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                    {event.title}
                  </h4>
                  <p className="text-[11px] text-[#5C1428]/90 font-light leading-tight drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                    {event.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </FadeUp>
      </section>

      {/* ==================== PAGE 2: WEDDING DAY (HALDI BACKGROUND) ==================== */}
      <section className="relative min-h-screen pt-8 sm:pt-12 pb-6 px-4 flex flex-col justify-start items-center overflow-hidden">
        <Image
          src="/Images/haldiimage.jpg"
          alt="Haldi Background"
          fill
          priority
          className="object-cover object-center"
        />

        <FadeUp delay={0.2}>
          <div className="relative z-20 mx-auto max-w-md w-full flex flex-col items-center text-center px-4">
            
            {/* Date Tag */}
            <div className="mb-2">
              <span className="inline-block px-3 py-0.5 rounded-full border border-[#7A2035]/30 bg-[#FAF6F0]/70 text-[#7A2035] uppercase tracking-[0.15em] text-[9px] font-semibold">
                25 January 2027
              </span>
              <h3 className="mt-0.5 font-serif text-lg sm:text-xl text-[#5C1428] font-medium drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                Wedding Day
              </h3>
            </div>

            {/* Day 2 Events */}
            <div className="space-y-2.5 w-full max-w-xs">
              {weddingDay.map((event, index) => (
                <div key={index} className="space-y-0">
                  <span className="inline-block text-[9px] uppercase tracking-[0.2em] text-[#7A2035] font-semibold">
                    ❖ {event.time}
                  </span>
                  <h4 className="font-serif text-sm sm:text-base text-[#5C1428] font-medium leading-tight drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                    {event.title}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-[#5C1428]/90 font-light leading-tight drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
                    {event.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </FadeUp>
      </section>
    </div>
  );
}