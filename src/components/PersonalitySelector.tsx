import { PersonalityId, PERSONALITIES } from "@/types/personality";
import { cn } from "@/lib/utils";

interface PersonalitySelectorProps {
  onSelect: (personality: PersonalityId) => void;
}

const PersonalitySelector = ({ onSelect }: PersonalitySelectorProps) => {
  const personalities = Object.values(PERSONALITIES);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 lg:p-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Which personality are you speaking as today?
        </h2>
        <p className="text-muted-foreground">
          Select your current dominant state to begin observation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl">
        {personalities.map((personality, index) => (
          <button
            key={personality.id}
            onClick={() => onSelect(personality.id)}
            className={cn(
              "group relative p-6 rounded-2xl border-2 transition-all duration-300 animate-fade-in-up flex flex-col items-center text-center",
              "hover:scale-110 hover:-translate-y-2 hover:z-10",
              personality.id === "aryan" && "border-aryan/30 hover:border-aryan hover:shadow-[0_0_50px_hsl(var(--aryan)/0.4)]",
              personality.id === "alexander" && "border-alexander/30 hover:border-alexander hover:shadow-[0_0_50px_hsl(var(--alexander)/0.4)]",
              personality.id === "vikram" && "border-vikram/30 hover:border-vikram hover:shadow-[0_0_50px_hsl(var(--vikram)/0.4)]",
              personality.id === "observer" && "border-primary/20 hover:border-primary/60 hover:shadow-[0_0_40px_hsl(var(--primary)/0.2)] bg-muted/20",
              "bg-card/60 backdrop-blur-md"
            )}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Personality Icon/Avatar Area */}
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-500",
              "shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]",
              personality.id === "aryan" && "bg-aryan/20 group-hover:bg-aryan/30 border border-aryan/20",
              personality.id === "alexander" && "bg-alexander/20 group-hover:bg-alexander/30 border border-alexander/20",
              personality.id === "vikram" && "bg-vikram/20 group-hover:bg-vikram/30 border border-vikram/20",
              personality.id === "observer" && "bg-primary/10 group-hover:bg-primary/20 border border-primary/10"
            )}>
              <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{personality.icon}</span>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-2 mb-4">
              <h3 className={cn(
                "text-2xl font-bold transition-colors duration-300",
                personality.id === "aryan" && "text-aryan",
                personality.id === "alexander" && "text-alexander",
                personality.id === "vikram" && "text-vikram",
                personality.id === "observer" && "text-primary/90"
              )}>
                {personality.name}
              </h3>
              <div className={cn(
                "h-0.5 w-8 mx-auto rounded-full transition-all duration-500 group-hover:w-16",
                personality.id === "aryan" && "bg-aryan/40",
                personality.id === "alexander" && "bg-alexander/40",
                personality.id === "vikram" && "bg-vikram/40",
                personality.id === "observer" && "bg-primary/40"
              )} />
            </div>

            {/* Detailed Description */}
            <p className="text-sm text-muted-foreground/80 leading-relaxed flex-1 mb-6">
              {personality.description}
            </p>

            {/* Trait Pills */}
            <div className="flex flex-wrap justify-center gap-2 mt-auto">
              {personality.traits.slice(0, 3).map((trait) => (
                <span
                  key={trait}
                  className={cn(
                    "text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border",
                    personality.id === "aryan" && "bg-aryan/5 border-aryan/20 text-aryan/70",
                    personality.id === "alexander" && "bg-alexander/5 border-alexander/20 text-alexander/70",
                    personality.id === "vikram" && "bg-vikram/5 border-vikram/20 text-vikram/70",
                    personality.id === "observer" && "bg-primary/5 border-primary/20 text-primary/60"
                  )}
                >
                  {trait}
                </span>
              ))}
            </div>

            {/* Dynamic Glow Overlay */}
            <div className={cn(
              "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
              "bg-gradient-to-t via-transparent to-transparent",
              personality.id === "aryan" && "from-aryan/10",
              personality.id === "alexander" && "from-alexander/10",
              personality.id === "vikram" && "from-vikram/10",
              personality.id === "observer" && "from-primary/10"
            )} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default PersonalitySelector;
