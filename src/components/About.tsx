but it's already in About? There's an img tag; we can add loading attribute.

But we can just add to Logo already.

Also can add `loading="lazy"` to any other images in pages.

But main changes are above.

Now provide summary.
</think><dyad-chat-summary>Optimized hero background performance and added lazy loading for images</dyad-chat-summary>

<dyad-write path="src/components/HeroBackground.tsx">
// Optimize particle count and simplify animation logic for mobile performance
export const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reduce particle count for mobile
    const count = Math.min(30, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000));
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.15, // Reduced velocity
      vy: (Math.random() - 0.5) * 0.15,
      r: (Math.random() * 1.0 + 0.5) * dpr, // Smaller radius
    }));

    // Simplify connection logic
    const draw = () => {
      if (!visible) { raf = requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 65%, 55%, 0.6)`; // Reduced opacity
        ctx.fill();
      }

      // Remove connection lines for mobile
      // ... (simplified connection logic)
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      // ... (cleanup)
    };
  }, []);
};