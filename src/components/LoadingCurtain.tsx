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
        className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-background via-background to-card transition-transform duration-1000 ease-in-out ${phase === "revealing" ? "-translate-x-full" : "translate-x-0"
          }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,hsl(var(--primary)/0.05)_50%,hsl(var(--primary)/0.1)_100%)]" />
        <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Right curtain */}
      <div
        className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-background via-background to-card transition-transform duration-1000 ease-in-out ${phase === "revealing" ? "translate-x-full" : "translate-x-0"
          }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(-90deg,transparent_0%,hsl(var(--primary)/0.05)_50%,hsl(var(--primary)/0.1)_100%)]" />
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Center loading indicator */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${phase === "revealing" ? "opacity-0" : "opacity-100"
          }`}
      >
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Outer glow aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[60px] animate-pulse" />

          {/* Ring 1 - slow, large */}
          <div className="absolute top-1/2 left-1/2 w-40 h-40 rounded-full border border-primary/20 animate-spin" style={{ animationDuration: "12s" }}>
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/40" />
          </div>

          {/* Ring 2 - fast, medium */}
          <div className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full border border-aryan/30 animate-spin" style={{ animationDuration: "4s", animationDirection: "reverse" }}>
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-aryan shadow-[0_0_15px_hsl(var(--aryan))]" />
          </div>

          {/* Ring 3 - varying speed, small */}
          <div className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full border border-alexander/40 animate-spin" style={{ animationDuration: "6s" }}>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-alexander shadow-[0_0_10px_hsl(var(--alexander))]" />
          </div>

          {/* Inner nucleus */}
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-card to-background border border-primary/40 flex items-center justify-center shadow-[0_0_50px_rgba(var(--primary),0.15)] z-10 backdrop-blur-md">
            <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: "3s" }} />
            <span className="text-2xl font-bold tracking-tighter text-primary drop-shadow-[0_0_12px_hsl(var(--primary)/0.6)]">V</span>
          </div>
        </div>

        {/* Loading text with animated bar */}
        <div className="flex flex-col items-center mt-4 gap-4">
          <p className="text-xs text-primary tracking-[0.4em] uppercase font-light animate-pulse">
            System Initialization
          </p>
          <div className="w-48 h-[2px] bg-primary/10 rounded-full overflow-hidden relative">
            <style>
              {`
                @keyframes sweep {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(100%); }
                }
                .animate-sweep {
                  animation: sweep 2s infinite linear;
                }
              `}
            </style>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent w-full animate-sweep" />
          </div>
        </div>
      </div>

      {/* Scan lines effect */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,hsl(var(--primary)/0.02)_2px,hsl(var(--primary)/0.02)_4px)] pointer-events-none" />
    </div>
  );
};

export default LoadingCurtain;
