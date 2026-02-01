import { useState } from "react";

interface PersonalitySphere {
  id: string;
  name: string;
  shortName: string;
  colorClass: string;
  glowClass: string;
  traits: string[];
}

const personalities: PersonalitySphere[] = [
  {
    id: "aryan",
    name: "Aryan",
    shortName: "AR",
    colorClass: "bg-aryan",
    glowClass: "shadow-[0_0_30px_hsl(var(--aryan)/0.6)]",
    traits: ["Intelligence", "Logic", "Planning", "Focus", "Discipline"],
  },
  {
    id: "alexander",
    name: "Alexander",
    shortName: "AL",
    colorClass: "bg-alexander",
    glowClass: "shadow-[0_0_30px_hsl(var(--alexander)/0.6)]",
    traits: ["Bravery", "Fearlessness", "Fighter", "Justice", "Confidence"],
  },
  {
    id: "vikram",
    name: "Vikram Aditya",
    shortName: "VA",
    colorClass: "bg-vikram",
    glowClass: "shadow-[0_0_30px_hsl(var(--vikram)/0.6)]",
    traits: ["Love", "Freedom", "Emotion", "Creativity", "Romance"],
  },
];

const OrbitVisualization = () => {
  const [hoveredPersonality, setHoveredPersonality] = useState<string | null>(null);

  return (
    <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
      {/* Orbital rings */}
      <div className="absolute inset-0 rounded-full border border-primary/20" />
      <div className="absolute inset-4 rounded-full border border-primary/10" />
      <div className="absolute inset-8 rounded-full border border-primary/5" />

      {/* Core Nucleus - A */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-core to-core/70 flex items-center justify-center shadow-[0_0_60px_hsl(var(--core)/0.5)] animate-pulse-glow">
            <span className="text-4xl md:text-5xl font-bold text-primary-foreground tracking-tighter">
              A
            </span>
          </div>
          {/* Inner glow ring */}
          <div className="absolute inset-0 rounded-full border-2 border-core-glow/40 animate-pulse-glow" />
        </div>
      </div>

      {/* Orbiting Personalities */}
      <div className="absolute inset-0 flex items-center justify-center">
        {personalities.map((personality, index) => (
          <div
            key={personality.id}
            className={`absolute ${
              index === 0 ? "animate-orbit-1" : index === 1 ? "animate-orbit-2" : "animate-orbit-3"
            }`}
            style={{ animationPlayState: hoveredPersonality === personality.id ? "paused" : "running" }}
          >
            <div
              className={`relative w-14 h-14 md:w-16 md:h-16 rounded-full ${personality.colorClass} ${personality.glowClass} flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110`}
              onMouseEnter={() => setHoveredPersonality(personality.id)}
              onMouseLeave={() => setHoveredPersonality(null)}
            >
              <span className="text-sm md:text-base font-bold text-white">
                {personality.shortName}
              </span>

              {/* Tooltip */}
              {hoveredPersonality === personality.id && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full bg-card border border-border rounded-lg p-3 shadow-xl min-w-[160px] z-20 animate-fade-in-up">
                  <p className="font-semibold text-foreground text-sm mb-1">
                    {personality.name}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {personality.traits.slice(0, 3).map((trait) => (
                      <span
                        key={trait}
                        className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default OrbitVisualization;
