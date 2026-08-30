"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Royal Golden Glitters + Falling Hearts Canvas Animation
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

    // Helper to draw a heart shape
    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      rotation: number,
      opacity: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.globalAlpha = Math.max(0, Math.min(1, opacity));
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = 8;

      context.beginPath();
      const topCurveHeight = size * 0.3;
      context.moveTo(0, topCurveHeight);
      // Top left curve
      context.bezierCurveTo(
        -size / 2,
        -size / 2,
        -size,
        topCurveHeight,
        0,
        size
      );
      // Top right curve
      context.bezierCurveTo(
        size,
        topCurveHeight,
        size / 2,
        -size / 2,
        0,
        topCurveHeight
      );
      context.closePath();
      context.fill();
      context.restore();
    };

    // Particle Class for Glitter Dots
    class Glitter {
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
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.6 + 0.2;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random();
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;

        const colors = ["#D4AF37", "#B8860B", "#DAA520", "#FFF0BE"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        this.opacity += this.twinkleSpeed;
        if (this.opacity > 1 || this.opacity < 0.2) {
          this.twinkleSpeed = -this.twinkleSpeed;
        }

        if (this.y > height) {
          this.y = -10;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        context.fillStyle = this.color;
        context.shadowColor = "#D4AF37";
        context.shadowBlur = 6;

        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    // Particle Class for Falling Hearts
    class FallingHeart {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotSpeed: number;
      opacity: number;
      color: string;
      oscillationSpeed: number;
      step: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height; // Start above screen randomly
        this.size = Math.random() * 8 + 6; // Heart size between 6px and 14px
        this.speedY = Math.random() * 0.7 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.rotation = (Math.random() - 0.5) * Math.PI;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.5 + 0.35;
        this.oscillationSpeed = Math.random() * 0.03 + 0.01;
        this.step = Math.random() * 100;

        // Colors matching the wedding theme (Maroon, Gold, Soft Rose Gold)
        const colors = [
          "#7A2035",
          "#5C1428",
          "#D4AF37",
          "#C58B98",
          "#E8B4B8",
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.step += this.oscillationSpeed;
        this.y += this.speedY;
        this.x += Math.sin(this.step) * 0.6 + this.speedX;
        this.rotation += this.rotSpeed;

        if (this.y > height + 20) {
          this.y = -20;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        drawHeart(
          context,
          this.x,
          this.y,
          this.size,
          this.color,
          this.rotation,
          this.opacity
        );
      }
    }

    const glitters: Glitter[] = Array.from({ length: 35 }, () => new Glitter());
    const hearts: FallingHeart[] = Array.from({ length: 22 }, () => new FallingHeart());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render Glitters
      glitters.forEach((g) => {
        g.update();
        g.draw(ctx);
      });

      // Render Falling Hearts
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
      className="relative min-h-screen w-full overflow-hidden bg-[#FAF6F0] select-none flex flex-col justify-start"
    >
      {/* Background Image */}
      <Image
        src="/Images/ganeshji.jpg"
        alt="Wedding Card Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Subtle overlay for gradient contrast */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />

      {/* Canvas Layer for Glitters + Falling Hearts */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[6]"
      />

      {/* Main Content Box */}
      <div className="relative z-10 w-full max-w-xl mx-auto px-6 pt-16 sm:pt-20 pb-4 flex flex-col items-center text-center space-y-2">
        {/* Mantra Header */}
        <div className="flex items-center justify-center gap-2 text-[#7A2035] font-serif text-sm sm:text-base font-medium tracking-wide">
          <span>❖</span>
          <span>॥ श्री गणेशाय नमः ॥</span>
          <span>❖</span>
        </div>

        {/* Invitation Subtitle */}
        <p className="font-serif italic text-xs sm:text-sm text-[#7A2035]/90 max-w-xs sm:max-w-sm leading-relaxed pt-1">
          With the blessings of Lord Ganesha and our beloved elders, we invite
          you to the wedding festivities of
        </p>

        {/* Bride Section */}
        <div className="pt-1">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#5C1428] font-medium tracking-wide">
            Vaibhav
          </h1>
          <p className="font-serif text-xs sm:text-sm text-[#7A2035] mt-1 font-medium">
            d/o Mrs. Prabha & Late Shri Narendra Narayan Mathur
          </p>
        </div>

        {/* Connector */}
        <p className="font-serif italic text-sm sm:text-base text-[#7A2035] py-0.5">
          and
        </p>

        {/* Groom Section */}
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#5C1428] font-medium tracking-wide">
            Ruchita
          </h1>
          <p className="font-serif text-xs sm:text-sm text-[#7A2035] mt-1 font-medium">
            s/o Mrs. Vidhi & Mr. Vikas Tandon
          </p>
        </div>

        {/* Date Line */}
        <div className="pt-3">
          <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#7A2035] font-semibold border-y border-[#7A2035]/30 py-1.5 px-6 inline-block bg-[#FAF6F0]/40 backdrop-blur-[1px] rounded-sm">
            24 • 25 JANUARY 2027
          </p>
        </div>
      </div>

      {/* Down Arrow for Scrolling */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-center">
        <div className="animate-bounce text-[#7A2035] flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 opacity-80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}