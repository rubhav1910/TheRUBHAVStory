'use client';

import { useEffect, useRef } from 'react';

export default function FallingPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    window.addEventListener('resize', handleResize, { passive: true });

    // Realistic Organic Rose Petal Class
    class Petal {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      angle: number;
      spin: number;
      flip: number;
      flipSpeed: number;
      color: string;
      shadowColor: string;
      alpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height - 50;
        this.size = Math.random() * 8 + 10; // Natural rose petal scale
        this.speedY = Math.random() * 1.0 + 0.5; // Gentle falling speed
        this.speedX = Math.random() * 0.8 - 0.4;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.03;
        this.flip = Math.random() * Math.PI * 2;
        this.flipSpeed = Math.random() * 0.04 + 0.02;

        // Rich Velvet Rose Tones & Deep Red Shades for realism
        const colors = [
          '#B91C1C', // Deep Crimson
          '#DC2626', // Vibrant Red Rose
          '#991B1B', // Dark Velvet Red
          '#E11D48', // Rose Pink Red
          '#881337', // Deep Maroon Red
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.shadowColor = '#450A0A';
        this.alpha = Math.random() * 0.4 + 0.6;
      }

      update() {
        this.y += this.speedY;
        this.x += Math.sin(this.angle) * 0.8 + this.speedX;
        this.angle += this.spin;
        this.flip += this.flipSpeed; // Creates 3D tumbling/fluttering illusion

        if (this.y > height + 30) {
          this.y = -40;
          this.x = Math.random() * width;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle);
        
        // Scale horizontally using cosine of flip to simulate 3D rotation/flutter
        const scaleX = Math.cos(this.flip);
        context.scale(scaleX, 1);

        context.globalAlpha = this.alpha;
        context.fillStyle = this.color;
        context.shadowColor = this.shadowColor;
        context.shadowBlur = 6;

        // Realistic Organic Rose Petal Shape Path (Curved teardrop/heart-ish curve)
        context.beginPath();
        context.moveTo(0, -this.size);
        context.bezierCurveTo(
          this.size * 0.9, -this.size * 0.8,
          this.size * 1.1, this.size * 0.6,
          0, this.size
        );
        context.bezierCurveTo(
          -this.size * 1.1, this.size * 0.6,
          -this.size * 0.9, -this.size * 0.8,
          0, -this.size
        );
        context.closePath();
        context.fill();

        // Subtle inner vein/highlight line for depth
        context.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        context.lineWidth = 0.8;
        context.beginPath();
        context.moveTo(0, -this.size * 0.6);
        context.lineTo(0, this.size * 0.4);
        context.stroke();

        context.restore();
      }
    }

    const petalsCount = 35; // Balanced count for high performance & beauty
    const petals: Petal[] = Array.from({ length: petalsCount }, () => new Petal());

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
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 will-change-transform"
    />
  );
}