import { useState, useEffect } from "react";

interface LoadingCurtainProps {
  onComplete: () => void;
}

const LoadingCurtain = ({ onComplete }: LoadingCurtainProps) => {
  const [phase, setPhase] = useState<"loading" | "revealing" | "complete">("loading");

  useEffect(() => {
    // Loading phase
    const loadTimer = setTimeout(() => {
      setPhase("revealing");
    }, 1500);

    // Complete phase
    const completeTimer = setTimeout(() => {
      setPhase("complete");
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (phase === "complete") return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* Left curtain */}
      <div
        className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-background via-background to-card transition-transform duration-1000 ease-in-out ${
          phase === "revealing" ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,hsl(var(--primary)/0.05)_50%,hsl(var(--primary)/0.1)_100%)]" />
        <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Right curtain */}
      <div
        className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-background via-background to-card transition-transform duration-1000 ease-in-out ${
          phase === "revealing" ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(-90deg,transparent_0%,hsl(var(--primary)/0.05)_50%,hsl(var(--primary)/0.1)_100%)]" />
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Center loading indicator */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
          phase === "revealing" ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="relative">
          {/* Outer ring */}
          <div className="w-20 h-20 rounded-full border-2 border-primary/30 animate-spin" style={{ animationDuration: "3s" }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
          </div>
          
          {/* Inner nucleus */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-core to-core/60 flex items-center justify-center shadow-[0_0_30px_hsl(var(--core)/0.5)]">
            <span className="text-lg font-bold text-background">A</span>
          </div>
        </div>

        {/* Loading text */}
        <p className="text-center mt-6 text-sm text-muted-foreground tracking-widest uppercase animate-pulse">
          Initializing VIRO
        </p>
      </div>

      {/* Scan lines effect */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--primary)/0.02)_2px,hsl(var(--primary)/0.02)_4px)] pointer-events-none" />
    </div>
  );
};

export default LoadingCurtain;
