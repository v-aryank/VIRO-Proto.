import { useState } from "react";

interface PersonalitySphere {
  id: string;
  name: string;
  shortName: string;
  traits: string[];
  orbitRadius: number;
  duration: number;
  startAngle: number;
  colorClass: string;
  glowStyle: string;
}

const personalities: PersonalitySphere[] = [
  {
    id: "aryan",
    name: "Aryan",
    shortName: "AR",
    traits: ["Intelligence", "Logic", "Planning", "Focus", "Discipline"],
    orbitRadius: 130,
    duration: 12,
    startAngle: 0,
    colorClass: "from-aryan via-aryan/80 to-aryan/60",
    glowStyle: "0 0 20px hsl(var(--aryan) / 0.7), 0 0 40px hsl(var(--aryan) / 0.4)",
  },
  {
    id: "alexander",
    name: "Alexander",
    shortName: "AL",
    traits: ["Bravery", "Fearlessness", "Fighter", "Justice", "Confidence"],
    orbitRadius: 145,
    duration: 16,
    startAngle: 120,
    colorClass: "from-alexander via-alexander/80 to-alexander/60",
    glowStyle: "0 0 20px hsl(var(--alexander) / 0.7), 0 0 40px hsl(var(--alexander) / 0.4)",
  },
  {
    id: "vikram",
    name: "Vikram Aditya",
    shortName: "VA",
    traits: ["Love", "Freedom", "Emotion", "Creativity", "Romance"],
    orbitRadius: 160,
    duration: 20,
    startAngle: 240,
    colorClass: "from-vikram via-vikram/80 to-vikram/60",
    glowStyle: "0 0 20px hsl(var(--vikram) / 0.7), 0 0 40px hsl(var(--vikram) / 0.4)",
  },
];

const OrbitVisualization = () => {
  const [hoveredPersonality, setHoveredPersonality] = useState<string | null>(null);

  return (
    <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px]">
      {/* Outer glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-primary/5 via-transparent to-transparent blur-xl" />

      {/* Orbital paths - electron shell style */}
      <div className="absolute inset-4 rounded-full border border-orbit-1/30 shadow-[0_0_15px_hsl(var(--orbit-1)/0.2),inset_0_0_15px_hsl(var(--orbit-1)/0.1)]" />
      <div className="absolute inset-12 rounded-full border border-orbit-2/25 shadow-[0_0_12px_hsl(var(--orbit-2)/0.15),inset_0_0_12px_hsl(var(--orbit-2)/0.08)]" />
      <div className="absolute inset-20 rounded-full border border-orbit-3/20 shadow-[0_0_10px_hsl(var(--orbit-3)/0.1),inset_0_0_10px_hsl(var(--orbit-3)/0.05)]" />

      {/* Additional orbital rings for depth */}
      <div className="absolute inset-2 rounded-full border border-primary/5" />
      <div className="absolute inset-8 rounded-full border border-primary/8 opacity-50" />

      {/* Core Nucleus - A */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          {/* Outer nucleus glow */}
          <div className="absolute -inset-4 rounded-full bg-core/20 blur-xl animate-pulse-glow" />
          <div className="absolute -inset-2 rounded-full bg-core/30 blur-md" />

          {/* Main nucleus */}
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-core via-core/80 to-core/60 flex items-center justify-center shadow-[0_0_50px_hsl(var(--core)/0.6),0_0_100px_hsl(var(--core)/0.3),inset_0_0_20px_hsl(var(--core-glow)/0.4)]">
            <span className="text-3xl md:text-4xl font-bold text-background tracking-tighter drop-shadow-[0_0_10px_hsl(var(--core-glow))]">
              A
            </span>
          </div>

          {/* Inner glow ring */}
          <div className="absolute inset-0 rounded-full border-2 border-core-glow/50 animate-pulse-glow" />

          {/* Nucleus particles */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-core-glow/60 blur-[1px]"
              style={{
                top: `${40 + Math.sin((i * 120 * Math.PI) / 180) * 30}%`,
                left: `${40 + Math.cos((i * 120 * Math.PI) / 180) * 30}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Orbiting Electrons (Personalities) - Fixed positioning */}
      {personalities.map((personality) => {
        const isHovered = hoveredPersonality === personality.id;

        return (
          <div
            key={personality.id}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: personality.orbitRadius * 2,
              height: personality.orbitRadius * 2,
              animation: `spin ${personality.duration}s linear infinite`,
              animationPlayState: isHovered ? "paused" : "running",
            }}
          >
            {/* Electron positioned at the edge of orbit */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                transform: `translateX(-50%) translateY(-50%) rotate(${personality.startAngle}deg)`,
              }}
            >
              {/* Electron trail */}
              <div
                className="absolute -inset-1 rounded-full blur-sm opacity-60"
                style={{
                  background: `hsl(var(--${personality.id}))`,
                }}
              />

              {/* Main electron sphere */}
              <div
                className={`relative w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer transition-all duration-300 hover:scale-125 flex items-center justify-center bg-gradient-to-br ${personality.colorClass} pointer-events-auto`}
                style={{
                  boxShadow: personality.glowStyle,
                }}
                onMouseEnter={() => setHoveredPersonality(personality.id)}
                onMouseLeave={() => setHoveredPersonality(null)}
              >
                <span className="text-[10px] md:text-xs font-bold text-white/90 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                  {personality.shortName}
                </span>

                {/* Tooltip - Fixed positioning outside the rotating container */}
                {isHovered && (
                  <div
                    className="absolute bottom-full left-1/2 mb-4 bg-background/80 backdrop-blur-xl border border-white/10 rounded-lg p-3 shadow-[0_0_40px_rgba(0,0,0,0.5)] min-w-[180px] z-50 animate-fade-in-up"
                    style={{
                      transform: "translateX(-50%)",
                      pointerEvents: "none",
                    }}
                  >
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-primary/40 rounded-tl" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-primary/40 rounded-br" />

                    <div className="flex items-center justify-between mb-2">
                      <p className="font-bold text-[10px] tracking-[0.2em] uppercase text-white/90">
                        {personality.name}
                      </p>
                      <div className={`w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor]`}
                        style={{ color: `hsl(var(--${personality.id}))`, backgroundColor: 'currentColor' }} />
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-2" />

                    <div className="flex flex-wrap gap-1.5">
                      {personality.traits.map((trait) => (
                        <div
                          key={trait}
                          className="flex items-center gap-1 opacity-80"
                        >
                          <div className="w-1 h-1 rounded-full bg-primary/40" />
                          <span className="text-[9px] text-muted-foreground whitespace-nowrap">
                            {trait}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Scanline effect */}
                    <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none opacity-10">
                      <div className="w-full h-1 bg-white/20 animate-sweep" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Ambient energy particles */}
      <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-primary/40 rounded-full animate-float"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-transparent via-transparent to-background/40 pointer-events-none" />
    </div>
  );
};

export default OrbitVisualization;
