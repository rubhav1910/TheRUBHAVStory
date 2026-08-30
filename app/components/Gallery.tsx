"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import FadeUp from "./FadeUp";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const images = [
  {
    src: "/Images/gallery1.jpg",
    title: "Roka Ceremony",
  },
  {
    src: "/Images/gallery2.jpg",
    title: "Together",
  },
  {
    src: "/Images/gallery3.jpg",
    title: "Forever Begins",
  },
  {
    src: "/Images/gallery4.jpg",
    title: "Our Story",
  },
];

export default function Gallery() {
  const [index, setIndex] = useState(-1);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Exact Original Sparkle Particle Logic + Falling Flowers Layer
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

    // 1. Exact Original Sparkle Animation Class
    class Sparkle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      twinkleSpeed: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.8 + 0.8;
        this.speedY = (Math.random() - 0.5) * 0.9;
        this.speedX = (Math.random() - 0.5) * 0.9;
        this.opacity = Math.random();
        this.twinkleSpeed = Math.random() * 0.04 + 0.015;

        const colors = ["#D4AF37", "#F3D98D", "#FFF0BE", "#E9C46A", "#FFFFFF"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        this.opacity += this.twinkleSpeed;
        if (this.opacity > 1 || this.opacity < 0.1) {
          this.twinkleSpeed = -this.twinkleSpeed;
        }

        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        context.fillStyle = this.color;
        context.shadowColor = "#D4AF37";
        context.shadowBlur = 12;

        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    // 2. Gentle Floating Flowers & Petals Class
    class FlowerPetal {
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
        this.speedY = Math.random() * 0.8 + 0.4;
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.3;
        this.angle = Math.random() * 360;
        this.spin = (Math.random() - 0.5) * 0.02;

        const colors = ["#D4AF37", "#E6C280", "#E8B4B8", "#F3D98D", "#7A2035"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.4 + 0.3;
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

        // Draw 5-Petal Floral Shape
        for (let i = 0; i < 5; i++) {
          context.rotate((Math.PI * 2) / 5);
          context.beginPath();
          context.ellipse(0, this.size, this.size * 0.4, this.size * 1.1, 0, 0, Math.PI * 2);
          context.fill();
        }

        context.restore();
      }
    }

    const sparkles: Sparkle[] = Array.from({ length: 65 }, () => new Sparkle());
    const flowers: FlowerPetal[] = Array.from({ length: 20 }, () => new FlowerPetal());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      sparkles.forEach((s) => {
        s.update();
        s.draw(ctx);
      });

      flowers.forEach((f) => {
        f.update();
        f.draw(ctx);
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
    <FadeUp delay={0.35}>
      <section
        id="gallery"
        className="relative overflow-hidden py-16 md:py-24 bg-[#FAF6F0] text-[#5C1428] select-none"
      >
        {/* Subtle Textured Canvas Pattern Background */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none" 
          style={{
            backgroundImage: `radial-gradient(#7A2035 0.75px, transparent 0.75px), radial-gradient(#D4AF37 0.75px, #FAF6F0 0.75px)`,
            backgroundSize: `30px 30px`,
            backgroundPosition: `0 0, 15px 15px`
          }}
        />

        {/* Ambient Warm Golden Glow Overlay */}
        <div className="absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#D4AF37]/20 blur-[140px] pointer-events-none" />

        {/* Floating Sparkles & Flowers Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-30"
        />

        <div className="relative z-20 mx-auto max-w-7xl px-4 md:px-6">
          {/* Header Section */}
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[#7A2035] text-xl tracking-[0.4em] drop-shadow-sm">
              ✦ ❦ ✦
            </span>

            <p className="mt-3 font-sans uppercase tracking-[0.45em] text-xs md:text-sm text-[#7A2035] font-semibold">
              Captured Moments
            </p>

            <h2 className="mt-3 md:mt-5 font-serif text-3xl md:text-6xl font-medium text-[#5C1428] leading-tight tracking-wide">
              A Glimpse Into
              <br />
              Our Story
            </h2>

            <div className="mx-auto mt-6 md:mt-8 flex items-center justify-center gap-4">
              <div className="h-px w-20 md:w-24 bg-gradient-to-r from-transparent to-[#7A2035]/50" />
              <span className="text-[#7A2035] text-xs">◆</span>
              <div className="h-px w-20 md:w-24 bg-gradient-to-l from-transparent to-[#7A2035]/50" />
            </div>

            <p className="mx-auto mt-6 md:mt-8 max-w-2xl font-serif text-sm md:text-lg italic leading-relaxed text-[#5C1428]/90 px-2 font-light">
              Every picture tells a story.
              <br className="hidden sm:inline" /> Every smile holds a memory.
              <br className="hidden sm:inline" /> Every moment brings us closer to forever.
            </p>
          </div>

          {/* Gallery Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {images.map((image, i) => (
              <FadeUp key={i} delay={0.15 * i}>
                <button
                  onClick={() => setIndex(i)}
                  className="group relative w-full overflow-hidden rounded-[20px] md:rounded-[28px] border border-[#7A2035]/20 bg-[#FAF6F0]/90 text-left shadow-[0_10px_30px_rgba(122,32,53,0.08)] backdrop-blur-md transition-all duration-300 hover:border-[#7A2035]/50 hover:shadow-[0_15px_35px_rgba(122,32,53,0.18)] hover:-translate-y-1"
                >
                  <div className="overflow-hidden relative">
                    <Image
                      src={image.src}
                      alt={image.title}
                      width={700}
                      height={900}
                      className="h-[220px] sm:h-[300px] md:h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    {/* Corner Flourishes */}
                    <span className="absolute top-3 left-3 text-[#7A2035]/80 text-lg font-serif pointer-events-none">
                      ❦
                    </span>
                    <span className="absolute top-3 right-3 text-[#7A2035]/80 text-lg font-serif rotate-90 pointer-events-none">
                      ❦
                    </span>
                  </div>

                  <div className="bg-[#FAF6F0] px-3 py-3 md:px-6 md:py-5 border-t border-[#7A2035]/15">
                    <p className="font-sans uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs text-[#7A2035] font-semibold">
                      Memory
                    </p>

                    <h3 className="mt-1 md:mt-2 font-serif text-sm sm:text-lg md:text-2xl text-[#5C1428] truncate font-medium">
                      {image.title}
                    </h3>
                  </div>
                </button>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        <Lightbox
          open={index >= 0}
          close={() => setIndex(-1)}
          index={index}
          slides={images.map((img) => ({
            src: img.src,
          }))}
        />
      </section>
    </FadeUp>
  );
}