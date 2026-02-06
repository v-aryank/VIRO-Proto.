import { useState, useEffect, useRef } from "react";
import { Personality, PersonalityId, DEFAULT_PERSONALITIES } from "@/types/personality";
import { cn } from "@/lib/utils";
import { Plus, Trash2, MoreVertical, X } from "lucide-react";

interface PersonalitySelectorProps {
  personalities: Personality[];
  onSelect: (personality: string) => void;
  onCreateNew: () => void;
  onDelete: (id: string) => void;
}

const PersonalitySelector = ({ personalities, onSelect, onCreateNew, onDelete }: PersonalitySelectorProps) => {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 lg:p-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Which personality are you speaking as today?
        </h2>
        <p className="text-muted-foreground">
          Select or create your current dominant state to begin observation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl">
        {personalities.map((personality, index) => {
          const isDefault = !!DEFAULT_PERSONALITIES[personality.id];

          return (
            <div
              key={personality.id}
              className="group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => onSelect(personality.id)}
                className={cn(
                  "w-full h-full relative p-6 rounded-2xl border-2 transition-all duration-300 animate-fade-in-up flex flex-col items-center text-center",
                  "hover:scale-105 hover:-translate-y-1 hover:z-10",
                  personality.id === "aryan" && "border-aryan/30 hover:border-aryan hover:shadow-[0_0_50px_hsl(var(--aryan)/0.4)]",
                  personality.id === "alexander" && "border-alexander/30 hover:border-alexander hover:shadow-[0_0_50px_hsl(var(--alexander)/0.4)]",
                  personality.id === "vikram" && "border-vikram/30 hover:border-vikram hover:shadow-[0_0_50px_hsl(var(--vikram)/0.4)]",
                  personality.id === "observer" && "border-primary/20 hover:border-primary/60 hover:shadow-[0_0_40px_hsl(var(--primary)/0.2)] bg-muted/20",
                  !isDefault && "border-purple-500/30 hover:border-purple-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.4)]",
                  "bg-card/60 backdrop-blur-md"
                )}
              >
                {/* Personality Icon/Avatar Area */}
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-500",
                  "shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]",
                  personality.id === "aryan" && "bg-aryan/20 group-hover:bg-aryan/30 border border-aryan/20",
                  personality.id === "alexander" && "bg-alexander/20 group-hover:bg-alexander/30 border border-alexander/20",
                  personality.id === "vikram" && "bg-vikram/20 group-hover:bg-vikram/30 border border-vikram/20",
                  personality.id === "observer" && "bg-primary/10 group-hover:bg-primary/20 border border-primary/10",
                  !isDefault && "bg-purple-500/20 group-hover:bg-purple-500/30 border border-purple-500/20"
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
                    personality.id === "observer" && "text-primary/90",
                    !isDefault && "text-purple-400"
                  )}>
                    {personality.name}
                  </h3>
                  <div className={cn(
                    "h-0.5 w-8 mx-auto rounded-full transition-all duration-500 group-hover:w-16",
                    personality.id === "aryan" && "bg-aryan/40",
                    personality.id === "alexander" && "bg-alexander/40",
                    personality.id === "vikram" && "bg-vikram/40",
                    personality.id === "observer" && "bg-primary/40",
                    !isDefault && "bg-purple-500/40"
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
                        personality.id === "observer" && "bg-primary/5 border-primary/20 text-primary/60",
                        !isDefault && "bg-purple-500/5 border-purple-500/20 text-purple-400/70"
                      )}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </button>

              {/* Advanced Menu for Custom Personalities */}
              {!isDefault && (
                <div className="absolute top-4 right-4 z-20" ref={openMenuId === personality.id ? menuRef : null}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === personality.id ? null : personality.id);
                    }}
                    className={cn(
                      "p-2 rounded-full transition-all duration-200",
                      openMenuId === personality.id
                        ? "bg-primary text-primary-foreground rotate-90"
                        : "bg-background/80 text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-foreground backdrop-blur-sm border border-border/50"
                    )}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openMenuId === personality.id && (
                    <div className="absolute top-full right-0 mt-2 w-32 bg-card border border-border rounded-xl shadow-xl py-1 animate-in fade-in zoom-in duration-200 origin-top-right overflow-hidden">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(personality.id);
                          setOpenMenuId(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted transition-colors border-t border-border/50"
                      >
                        <X className="w-3.5 h-3.5" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {/* Create New Character Button */}
        <button
          onClick={onCreateNew}
          className={cn(
            "group relative p-6 rounded-2xl border-2 border-dashed border-border/40 transition-all duration-300 animate-fade-in-up flex flex-col items-center justify-center text-center",
            "hover:scale-105 hover:-translate-y-1 hover:border-primary hover:bg-primary/5 hover:shadow-[0_0_40px_hsl(var(--primary)/0.2)]",
            "bg-card/40 backdrop-blur-md min-h-[300px]"
          )}
          style={{ animationDelay: `${personalities.length * 0.1}s` }}
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
            <Plus className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h3 className="text-xl font-bold text-muted-foreground group-hover:text-foreground mb-2">New Character</h3>
          <p className="text-sm text-muted-foreground/60">Initialize a new specialized observation state</p>
        </button>
      </div>
    </div>
  );
};

export default PersonalitySelector;
