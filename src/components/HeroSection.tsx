import OrbitVisualization from "./OrbitVisualization";
import { Button } from "@/components/ui/button";
import { ArrowDown, MessageCircle } from "lucide-react";

interface HeroSectionProps {
  onEnterChat: () => void;
}

const HeroSection = ({ onEnterChat }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      <div className="relative z-10 flex flex-col items-center gap-12 max-w-4xl mx-auto text-center">
        {/* Title */}
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-primary">VIRO</span>
            <span className="text-foreground/80 text-3xl md:text-4xl ml-2">1.0</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            AI-Powered Self-Observation & Personality Tracking System
          </p>
        </div>

        {/* Orbit Visualization */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <OrbitVisualization />
        </div>

        {/* Description */}
        <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="space-y-3">
            <p className="text-muted-foreground leading-relaxed">
              Observe your internal personality states through intelligent conversation.
            </p>
            <p className="text-sm text-muted-foreground/70">
              Track patterns • Understand trends • Build self-awareness
            </p>
          </div>

          {/* CTA Button */}
          <Button
            onClick={onEnterChat}
            size="lg"
            className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)] transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Enter Observation Chat
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <ArrowDown className="w-6 h-6 text-muted-foreground/50" />
        </div>
      </div>

      {/* Side decorations */}
      <div className="absolute top-1/4 left-8 w-32 h-32 bg-aryan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-8 w-40 h-40 bg-vikram/5 rounded-full blur-3xl" />
    </section>
  );
};

export default HeroSection;
