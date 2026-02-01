import OrbitVisualization from "./OrbitVisualization";
import { Button } from "@/components/ui/button";
import { ArrowDown, MessageCircle } from "lucide-react";

interface HeroSectionProps {
  onEnterChat: () => void;
}

const HeroSection = ({ onEnterChat }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.03)_0%,transparent_70%)]" />
      
      {/* Grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      {/* Radial glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-aryan/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[250px] h-[250px] bg-alexander/5 rounded-full blur-[60px]" />

      <div className="relative z-10 flex flex-col items-center gap-10 max-w-4xl mx-auto text-center">
        {/* Title */}
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-aryan to-alexander bg-clip-text text-transparent drop-shadow-[0_0_30px_hsl(var(--primary)/0.5)]">VIRO</span>
            <span className="text-foreground/60 text-3xl md:text-4xl ml-3 font-light">1.0</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            AI-Powered Self-Observation & Personality Tracking System
          </p>
        </div>

        {/* Orbit Visualization */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          <OrbitVisualization />
        </div>

        {/* Description */}
        <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="space-y-3">
            <p className="text-muted-foreground leading-relaxed">
              Observe your internal personality states through intelligent conversation.
            </p>
            <p className="text-sm text-muted-foreground/60">
              Track patterns • Understand trends • Build self-awareness
            </p>
          </div>

          {/* CTA Button */}
          <Button
            onClick={onEnterChat}
            size="lg"
            className="group relative overflow-hidden bg-gradient-to-r from-primary via-primary to-aryan/80 hover:from-primary/90 hover:to-aryan/70 text-primary-foreground px-8 py-6 text-lg shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_60px_hsl(var(--primary)/0.6)] transition-all duration-500 border border-primary/30"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Enter Observation Chat
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <ArrowDown className="w-5 h-5 text-primary/40" />
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-20 left-10 w-20 h-20 border-l-2 border-t-2 border-primary/20 rounded-tl-2xl" />
      <div className="absolute bottom-20 right-10 w-20 h-20 border-r-2 border-b-2 border-primary/20 rounded-br-2xl" />
    </section>
  );
};

export default HeroSection;
