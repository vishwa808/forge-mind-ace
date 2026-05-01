import { useEffect, useRef, useState } from "react";

/**
 * Full-screen intro video that plays once per browser session on first visit.
 * Skippable, auto-dismisses on end, respects prefers-reduced-motion.
 */
export const IntroOverlay = () => {
  const [show, setShow] = useState(false);
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("intro-seen");
    if (!seen && !reduce) {
      setShow(true);
      sessionStorage.setItem("intro-seen", "1");
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, []);

  const dismiss = () => {
    setFading(true);
    setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 500);
  };

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
      role="dialog"
      aria-label="Intro animation"
    >
      <video
        ref={videoRef}
        src="/intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={dismiss}
        onError={dismiss}
        className="h-full w-full object-cover"
      />
      <button
        onClick={dismiss}
        className="absolute bottom-6 right-6 rounded-full border border-primary/40 bg-background/70 px-4 py-2 text-xs font-medium uppercase tracking-wider text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary/10"
      >
        Skip intro →
      </button>
    </div>
  );
};
