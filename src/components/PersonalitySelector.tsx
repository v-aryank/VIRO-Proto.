import { PersonalityId, PERSONALITIES } from "@/types/personality";
import { cn } from "@/lib/utils";

interface PersonalitySelectorProps {
  onSelect: (personality: PersonalityId) => void;
}

const PersonalitySelector = ({ onSelect }: PersonalitySelectorProps) => {
  const personalities = Object.values(PERSONALITIES);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Which personality are you speaking as today?
        </h2>
        <p className="text-muted-foreground">
          Select your current dominant state to begin observation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {personalities.map((personality, index) => (
          <button
            key={personality.id}
            onClick={() => onSelect(personality.id)}
            className={cn(
              "group relative p-6 rounded-2xl border-2 transition-all duration-300 animate-fade-in-up",
              "hover:scale-105 hover:-translate-y-1",
              personality.id === "aryan" && "border-aryan/30 hover:border-aryan hover:shadow-[0_0_40px_hsl(var(--aryan)/0.3)]",
              personality.id === "alexander" && "border-alexander/30 hover:border-alexander hover:shadow-[0_0_40px_hsl(var(--alexander)/0.3)]",
              personality.id === "vikram" && "border-vikram/30 hover:border-vikram hover:shadow-[0_0_40px_hsl(var(--vikram)/0.3)]",
              "bg-card/50 backdrop-blur-sm"
            )}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Icon */}
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300",
              personality.id === "aryan" && "bg-aryan/20 group-hover:bg-aryan/30",
              personality.id === "alexander" && "bg-alexander/20 group-hover:bg-alexander/30",
              personality.id === "vikram" && "bg-vikram/20 group-hover:bg-vikram/30"
            )}>
              <span className="text-3xl">{personality.icon}</span>
            </div>

            {/* Name */}
            <h3 className={cn(
              "text-xl font-bold mb-2 transition-colors duration-300",
              personality.id === "aryan" && "text-aryan",
              personality.id === "alexander" && "text-alexander",
              personality.id === "vikram" && "text-vikram"
            )}>
              {personality.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {personality.description}
            </p>

            {/* Traits */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-4">
              {personality.traits.slice(0, 3).map((trait) => (
                <span
                  key={trait}
                  className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    personality.id === "aryan" && "bg-aryan/10 text-aryan/80",
                    personality.id === "alexander" && "bg-alexander/10 text-alexander/80",
                    personality.id === "vikram" && "bg-vikram/10 text-vikram/80"
                  )}
                >
                  {trait}
                </span>
              ))}
            </div>

            {/* Hover overlay */}
            <div className={cn(
              "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
              personality.id === "aryan" && "bg-gradient-to-t from-aryan/5 to-transparent",
              personality.id === "alexander" && "bg-gradient-to-t from-alexander/5 to-transparent",
              personality.id === "vikram" && "bg-gradient-to-t from-vikram/5 to-transparent"
            )} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default PersonalitySelector;
