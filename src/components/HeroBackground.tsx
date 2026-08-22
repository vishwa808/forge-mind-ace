import { useIsMobile } from "@/lib/utils";

"use client";

import { useEffect, useRef, useState } from "react";

export const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [hue, setHue] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reduce particle count for mobile
    const count = Math.min(30, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000));
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: (Math.random() * 1.0 + 0.5) * (window.devicePixelRatio || 1),
    }));

    // Simplify connection logic
    const draw = () => {
      if (!visible) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      for (const p of particles) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.offsetWidth) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.offsetHeight) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 65%, 55%, 0.6)`;
        ctx.fill();
      }

      // Remove connection lines for mobile
      requestAnimationFrame(draw);
    };
    draw();

    return () => {
      // Cleanup
    };
  }, [visible, hue, reduce]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};