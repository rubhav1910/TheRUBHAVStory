'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date('2027-01-24T00:00:00+05:30').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Pure Floating Glitter Canvas Animation (Exact Hero Match)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    class FloatingGlitter {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      twinkleSpeed: number;
      color: string;
      glowBlur: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.2 + 0.6;
        this.speedY = -(Math.random() * 0.5 + 0.2); // Upward float
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
        this.glowBlur = Math.random() * 6 + 3;

        const colors = ['#D4AF37', '#7A2035', '#B8860B', '#FFF0BE', '#C58B98'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.opacity += this.twinkleSpeed;

        if (this.opacity > 1 || this.opacity < 0.2) {
          this.twinkleSpeed = -this.twinkleSpeed;
        }

        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        context.fillStyle = this.color;
        context.shadowColor = '#D4AF37';
        context.shadowBlur = this.glowBlur;

        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }
    }

    const glitters: FloatingGlitter[] = Array.from({ length: 45 }, () => new FloatingGlitter());

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      glitters.forEach((g) => {
        g.update();
        g.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="countdown"
      className="relative w-full py-20 overflow-hidden bg-[#FAF6F0] select-none flex flex-col justify-center items-center"
    >
      {/* Background Image (Exact Hero Section Config) */}
      <Image
        src="/Images/ganeshji.jpg"
        alt="Wedding Card Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Floating Glitters Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Main Content Box */}
      <div className="relative z-20 w-full max-w-xl mx-auto px-6 flex flex-col items-center text-center space-y-3">
        {/* Mantra Header */}
        <div className="flex items-center justify-center gap-2 text-[#7A2035] font-serif text-sm sm:text-base font-medium tracking-wide">
          <span>❖</span>
          <span>॥ शुभ विवाह ॥</span>
          <span>❖</span>
        </div>

        {/* Section Title */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#5C1428] font-medium tracking-wide">
          Counting Down To Forever
        </h2>

        {/* Date Tag */}
        <div className="pt-1 pb-4">
          <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#7A2035] font-semibold border-y border-[#7A2035]/30 py-1.5 px-6 inline-block bg-[#FAF6F0]/40 backdrop-blur-[1px] rounded-sm">
            24 • 25 JANUARY 2027
          </p>
        </div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-4 w-full max-w-lg gap-3 sm:gap-4 md:gap-5">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map((item, index) => (
            <div
              key={index}
              className="relative group bg-[#FAF6F0]/60 backdrop-blur-sm py-4 px-2 sm:py-5 rounded-xl border border-[#7A2035]/20 shadow-[0_4px_20px_rgba(122,32,53,0.06)] transition-all duration-300 hover:border-[#7A2035]/40 hover:scale-105"
            >
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#5C1428] font-medium block tracking-wider">
                {mounted ? String(item.value).padStart(2, '0') : '00'}
              </span>
              <span className="font-serif text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#7A2035] font-medium mt-1 block">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}