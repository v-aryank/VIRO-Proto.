import { useState } from "react";

interface PersonalitySphere {
  id: string;
  name: string;
  shortName: string;
  traits: string[];
  orbitClass: string;
}

const personalities: PersonalitySphere[] = [
  {
    id: "aryan",
    name: "Aryan",
    shortName: "AR",
    traits: ["Intelligence", "Logic", "Planning", "Focus", "Discipline"],
    orbitClass: "animate-orbit-1",
  },
  {
    id: "alexander",
    name: "Alexander",
    shortName: "AL",
    traits: ["Bravery", "Fearlessness", "Fighter", "Justice", "Confidence"],
    orbitClass: "animate-orbit-2",
  },
  {
    id: "vikram",
    name: "Vikram Aditya",
    shortName: "VA",
    traits: ["Love", "Freedom", "Emotion", "Creativity", "Romance"],
    orbitClass: "animate-orbit-3",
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

      {/* Orbiting Electrons (Personalities) */}
      {personalities.map((personality, index) => {
        const orbitRadius = 130 + index * 15; // Varying orbit distances
        const isPaused = hoveredPersonality === personality.id;
        
        return (
          <div
            key={personality.id}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              animation: `orbit-${index + 1} ${12 + index * 4}s linear infinite`,
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            <div
              className="absolute"
              style={{
                transform: `translateX(${orbitRadius}px)`,
              }}
            >
              {/* Electron trail */}
              <div 
                className="absolute -inset-1 rounded-full blur-sm opacity-60"
                style={{
                  background: index === 0 
                    ? "hsl(var(--aryan))" 
                    : index === 1 
                    ? "hsl(var(--alexander))" 
                    : "hsl(var(--vikram))",
                }}
              />
              
              {/* Main electron sphere */}
              <div
                className={`relative w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer transition-all duration-300 hover:scale-125 flex items-center justify-center ${
                  index === 0 
                    ? "bg-gradient-to-br from-aryan via-aryan/80 to-aryan/60 shadow-[0_0_20px_hsl(var(--aryan)/0.7),0_0_40px_hsl(var(--aryan)/0.4)]" 
                    : index === 1 
                    ? "bg-gradient-to-br from-alexander via-alexander/80 to-alexander/60 shadow-[0_0_20px_hsl(var(--alexander)/0.7),0_0_40px_hsl(var(--alexander)/0.4)]"
                    : "bg-gradient-to-br from-vikram via-vikram/80 to-vikram/60 shadow-[0_0_20px_hsl(var(--vikram)/0.7),0_0_40px_hsl(var(--vikram)/0.4)]"
                }`}
                onMouseEnter={() => setHoveredPersonality(personality.id)}
                onMouseLeave={() => setHoveredPersonality(null)}
                style={{
                  transform: `rotate(${-((index * 120) + (Date.now() / 100))}deg)`,
                }}
              >
                <span 
                  className="text-[10px] md:text-xs font-bold text-white/90 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                  style={{ transform: "rotate(0deg)" }}
                >
                  {personality.shortName}
                </span>

                {/* Tooltip */}
                {hoveredPersonality === personality.id && (
                  <div 
                    className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full bg-card/95 backdrop-blur-md border border-border/50 rounded-lg p-3 shadow-[0_0_30px_hsl(var(--primary)/0.2)] min-w-[160px] z-30 animate-fade-in-up"
                    style={{ transform: "translateX(-50%) translateY(-100%)" }}
                  >
                    <p className={`font-semibold text-sm mb-1 ${
                      index === 0 ? "text-aryan" : index === 1 ? "text-alexander" : "text-vikram"
                    }`}>
                      {personality.name}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {personality.traits.slice(0, 3).map((trait) => (
                        <span
                          key={trait}
                          className="text-xs px-2 py-0.5 rounded-full bg-muted/80 text-muted-foreground"
                        >
                          {trait}
                        </span>
                      ))}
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
