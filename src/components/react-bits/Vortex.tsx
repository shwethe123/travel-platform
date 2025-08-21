// src/components/react-bits/Vortex.tsx
"use client";
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { createNoise3D } from "simplex-noise";

class Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  radius: number;
  hue: number;

  constructor() {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.life = 0;
    this.maxLife = 0;
    this.radius = 0;
    this.hue = 0;
  }

  init(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.z = Math.random() * width;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.life = 0;
    this.maxLife = 200 + Math.random() * 100;
    this.radius = 0;
    this.hue = 0;
  }

  update(
    canvas: HTMLCanvasElement | null,
    noise3D: (x: number, y: number, z: number) => number,
    baseHue: number,
    baseSpeed: number,
    rangeSpeed: number,
    baseRadius: number,
    rangeRadius: number
  ) {
    this.life++;
    if (this.life > this.maxLife) {
      this.init(canvas?.width || 0, canvas?.height || 0);
    }
    const ns =
      noise3D(this.x * 0.002, this.y * 0.002, this.z * 0.002) *
      Math.PI *
      2;
    this.vx = Math.cos(ns) * (baseSpeed + rangeSpeed);
    this.vy = Math.sin(ns) * (baseSpeed + rangeSpeed);
    this.x += this.vx;
    this.y += this.vy;
    this.z += 0.5;

    this.radius = baseRadius + Math.abs(Math.sin(this.life * 0.1)) * rangeRadius;
    this.hue = baseHue + this.y * 0.2;

    if (
      this.x < 0 ||
      this.x > (canvas?.width || 0) ||
      this.y < 0 ||
      this.y > (canvas?.height || 0)
    ) {
      this.init(canvas?.width || 0, canvas?.height || 0);
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 100%, 50%, ${
      1 - this.life / this.maxLife
    })`;
    ctx.fill();
  }

  isDead() {
    return this.life > this.maxLife;
  }
}

// --- Vortex Component ---
export const Vortex = ({
  children,
  className,
  containerClassName,
  particleCount = 700,
  rangeY = 100,
  baseHue = 120,
  baseSpeed = 0.0,
  rangeSpeed = 1.5,
  baseRadius = 1,
  rangeRadius = 2,
  backgroundColor = "black",
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  particleCount?: number;
  rangeY?: number;
  baseHue?: number;
  baseSpeed?: number;
  rangeSpeed?: number;
  baseRadius?: number;
  rangeRadius?: number;
  backgroundColor?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlePoolRef = useRef<Particle[]>([]);
  const particleCountRef = useRef<number>(particleCount);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>(0);
  const noise3D = createNoise3D();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (canvas && container) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const resize = () => {
          canvas.width = container.offsetWidth;
          canvas.height = container.offsetHeight;
        };
        window.addEventListener("resize", resize);
        resize();

        const particlePool = particlePoolRef.current;
        const particles = particlesRef.current;
        if (particlePool.length === 0) { // Only populate if empty
            for (let i = 0; i < particleCount; i++) {
                particlePool.push(new Particle());
            }
        }
        particleCountRef.current = particleCount;

        const tick = () => {
          if (!ctx) return;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (particles.length < particleCountRef.current) {
            const numToAdd = Math.min(
              particleCountRef.current - particles.length,
              10
            );
            for (let i = 0; i < numToAdd; i++) {
              const p = particlePool.pop() || new Particle();
              p.init(canvas.width, canvas.height);
              particles.push(p);
            }
          }

          particles.forEach((p, i) => {
            p.update(canvas, noise3D, baseHue, baseSpeed, rangeSpeed, baseRadius, rangeRadius);
            p.draw(ctx);
            if (p.isDead()) {
              particlePool.push(particles.splice(i, 1)[0]);
            }
          });

          animationFrameRef.current = requestAnimationFrame(tick);
        };

        animationFrameRef.current = requestAnimationFrame(tick);

        return () => {
          window.removeEventListener("resize", resize);
          cancelAnimationFrame(animationFrameRef.current);
        };
      }
    }
  }, [backgroundColor, baseHue, baseRadius, baseSpeed, particleCount, rangeRadius, rangeSpeed]);

  return (
    <div className={cn("relative h-full w-full", containerClassName)}>
      <canvas
        ref={canvasRef}
        className="absolute h-full w-full inset-0 z-0"
      ></canvas>
      <div ref={containerRef} className={cn("relative z-10", className)}>
        {children}
      </div>
    </div>
  );
};