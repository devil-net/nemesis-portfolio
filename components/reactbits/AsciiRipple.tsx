"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface AsciiRippleProps {
  className?: string;
  rippleSpeed?: number;
  damping?: number;
  maxRipples?: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  amplitude: number;
  speed: number;
}

export default function AsciiRipple({
  className = "",
  rippleSpeed = 4.2,
  damping = 0.965,
  maxRipples = 8,
}: AsciiRippleProps) {
  const pathname = usePathname();
  const isHero = pathname === "/";
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Only render the Katana Swords ASCII art canvas on the Hero ('/') page.
    // All other tabs use the clean ambient glow aura without background ASCII matrix drip.
    if (!isHero) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const ripples: Ripple[] = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const swordImg = new Image();
    let swordImgLoaded = false;
    swordImg.src = "/images/swords-art-clean.png";
    swordImg.onload = () => {
      swordImgLoaded = true;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const addRipple = (x: number, y: number) => {
      if (ripples.length >= maxRipples) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.max(width, height) * 0.5,
        amplitude: 1.0,
        speed: rippleSpeed,
      });
    };

    let lastMoveTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastMoveTime > 35) {
        lastMoveTime = now;
        addRipple(e.clientX, e.clientY);
      }
    };

    const handleClick = (e: MouseEvent) => {
      addRipple(e.clientX, e.clientY);
      setTimeout(() => addRipple(e.clientX, e.clientY), 80);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    addRipple(width * 0.35, height * 0.55);

    const waveBandWidth = 85;

    const render = () => {
      animId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.amplitude *= damping;
        if (r.amplitude < 0.02 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      if (swordImgLoaded) {
        const swordW = Math.min(width * 0.95, 1180);
        const swordH = swordW * (519 / 1024);
        const swordX = 0;
        const swordY = height - swordH;

        const blockSize = 14;
        const colsS = Math.ceil(swordW / blockSize);
        const rowsS = Math.ceil(swordH / blockSize);

        for (let r = 0; r < rowsS; r++) {
          const sy = r * blockSize;
          const targetY = swordY + sy;

          for (let c = 0; c < colsS; c++) {
            const sx = c * blockSize;
            const targetX = swordX + sx;

            let dispX = 0;
            let dispY = 0;

            for (const rip of ripples) {
              const dx = targetX - rip.x;
              const dy = targetY - rip.y;
              const dist = Math.hypot(dx, dy);
              const waveDist = dist - rip.radius;

              if (Math.abs(waveDist) < waveBandWidth) {
                const phase = (waveDist / waveBandWidth) * Math.PI;
                const wave = Math.cos(phase) * rip.amplitude;
                if (dist > 0) {
                  const factor = (wave * 12) / dist;
                  dispX += dx * factor;
                  dispY += dy * factor;
                }
              }
            }

            const srcX = (sx / swordW) * 1024;
            const srcY = (sy / swordH) * 519;
            const srcW = (blockSize / swordW) * 1024;
            const srcH = (blockSize / swordH) * 519;

            ctx.drawImage(
              swordImg,
              srcX,
              srcY,
              srcW,
              srcH,
              targetX + dispX,
              targetY + dispY,
              blockSize,
              blockSize
            );
          }
        }
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, [isHero, rippleSpeed, damping, maxRipples]);

  if (!isHero) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 w-full h-full ${className}`}
    />
  );
}
