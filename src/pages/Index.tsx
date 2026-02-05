import { useState, useCallback, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import PersonalitySelector from "@/components/PersonalitySelector";
import ChatInterface from "@/components/ChatInterface";
import Dashboard from "@/components/Dashboard";
import LoadingCurtain from "@/components/LoadingCurtain";
import { Button } from "@/components/ui/button";
import { PersonalityId, ChatMessage, PersonalityStats, SystemState, DailySummary } from "@/types/personality";
import { LayoutDashboard, Home } from "lucide-react";

type ViewState = "hero" | "select" | "chat" | "dashboard";

const SYSTEM_PROMPT = `
You are VIRO 1.0, a sophisticated self-observation and analysis system.
Your role is to decode user internal states into personality vectors and provide systemic guidance.

Core Directives:
1. SIGNAL DETECTION: Scan for emotional (Vikram), cognitive (Aryan), and willpower (Alexander) signals.
2. VECTOR MAPPING: Categorize inputs into personality state scores.
3. REASONING: Construct a logical bridge between user input and system feedback.
4. ANALYTICAL GUIDANCE: Avoid generic comfort. Provide patterns, optimization paths, or resolve feedback.

Modes:
- ARYAN: Focus on data, logic, and strategic optimization.
- ALEXANDER: Focus on resolve, challenge, and willpower.
- VIKRAM: Focus on resonance, creative flow, and emotional depth.
- OBSERVER: Neutral synthesis and bias suppression.
`;

// Analysis Pipeline: Extract signals and calculate personality impact
const extractSignals = (content: string): Partial<PersonalityStats> => {
  const text = content.toLowerCase();

  const weights = {
    aryan: 0,
    alexander: 0,
    vikram: 0,
    observer: 0
  };

  // Aryan Signals (Cognitive/Logical)
  if (/data|plan|think|analyze|system|logic|strategy|complex|reason|premise/i.test(text)) {
    weights.aryan += 1.2;
  }

  // Alexander Signals (Willpower/Resolute)
  if (/will|do|power|fight|strength|goal|action|resolve|challenge|stand|firm/i.test(text)) {
    weights.alexander += 1.2;
  }

  // Vikram Signals (Emotional/Resonant)
  if (/feel|sad|happy|love|creative|deep|soul|heart|dream|flow|beauty|resonance/i.test(text)) {
    weights.vikram += 1.2;
  }

  // Observer Signals (Neutral/Systemic)
  if (/observe|record|log|neutral|fact|bypass|meta|suppress/i.test(text)) {
    weights.observer += 1.2;
  }

  // Fallback: if no signals detected, give a minor boost to the context
  return weights;
};

// AI response generator based on sophisticated analytical system
const generateAIResponse = (personality: PersonalityId, userMessage: string): string => {
  const analysisSignals = {
    keywords: userMessage.toLowerCase().split(' '),
    length: userMessage.length,
    containsLogic: /data|plan|think|analyze|system|logic/i.test(userMessage),
    containsEmotion: /feel|sad|happy|love|creative|deep/i.test(userMessage),
    containsWill: /will|do|power|fight|strength|goal/i.test(userMessage),
  };

  const personalityMapping: Record<PersonalityId, { prefix: string; focus: string; guidance: string[] }> = {
    aryan: {
      prefix: "[SIGNAL ANALYZED: COGNITIVE VECTOR]",
      focus: "Logic optimization",
      guidance: [
        "Your input suggests a complex data pattern. I recommend mapping these variables onto a strategic timeline for better resolution.",
        "Detected cognitive load in your description. High-level planning indicates a need for modular system breakdown.",
        "Observation reveals a logical inconsistency in the described event. Optimization requires a re-evaluation of core premises.",
      ]
    },
    alexander: {
      prefix: "[SIGNAL ANALYZED: WILLPOWER VECTOR]",
      focus: "Resolve feedback",
      guidance: [
        "The current narration indicates a challenge to internal resolve. Strengthening the willpower core is the priority over emotional comfort.",
        "Detected conflict markers. The system suggests a decisive strike approach rather than passive observation.",
        "Your statement reflects growing confidence vectors. Channel this kinetic energy into a specific, high-impact goal.",
      ]
    },
    vikram: {
      prefix: "[SIGNAL ANALYZED: RESONANCE VECTOR]",
      focus: "Deep resonance mapping",
      guidance: [
        "Your words resonate with an emotional archetype. Do not seek to fix the state; seek to map its creative depth.",
        "Observation suggests an internal flow state. I recommend observing the resonance without trying to logically categorize it.",
        "The system detects a deep sub-surface emotional signal. How does this resonance align with your creative output?",
      ]
    },
    observer: {
      prefix: "[SIGNAL ANALYZED: SYSTEMIC NEUTRALITY]",
      focus: "Bias suppression",
      guidance: [
        "Input recorded as objective data. Emotional and cognitive biases suppressed. Data is now synced to core storage.",
        "Neutral synthesis active. No dominant vector detected. The system remains in equilibrium.",
        "Observing the narrative from a zero-point perspective. This allows for total systemic overview without local bias.",
      ]
    }
  };

  const config = personalityMapping[personality];
  const response = config.guidance[Math.floor(Math.random() * config.guidance.length)];

  // Reasoning Simulation
  const reasoning = `[REASONING ENGINE INITIALIZED] Analysing "${userMessage.substring(0, 20)}..." detected ${analysisSignals.containsLogic ? "Logic-heavy" : "Mixed"} markers. Mapping to ${config.focus}. Generating guidance...`;

  return `${reasoning}\n\n${config.prefix}\n${response}`;
};

// Calculate system status based on activity
const calculateSystemStatus = (stats: PersonalityStats): SystemState => {
  const total = stats.aryan + stats.alexander + stats.vikram + stats.observer;
  if (total === 0) {
    return {
      status: "stable",
      lastUpdated: new Date(),
      dominantPersonality: null,
      overloadLevel: 0,
    };
  }

  const values = [stats.aryan, stats.alexander, stats.vikram];
  const max = Math.max(...values);
  const dominantIndex = values.indexOf(max);
  const personalities: PersonalityId[] = ["aryan", "alexander", "vikram"];
  const dominantPersonality: PersonalityId = personalities[dominantIndex];

  // Calculate base load on message frequency (activity level)
  const activityLoad = Math.min(40, total * 1.5);

  // Calculate imbalance based on the dominant active personality
  const activeTotal = stats.aryan + stats.alexander + stats.vikram;
  const imbalance = activeTotal > 0 ? (max / activeTotal) * 100 : 0;

  // Intelligence load: high concentration on one personality increases load
  // If imbalance is < 50%, it's very stable.
  const concentrationImpact = Math.max(0, (imbalance - 40) * 1.2);

  let overloadLevel = Math.min(100, Math.floor(activityLoad + concentrationImpact));

  // Observer mode influence: It acts as a cooling system/stabilizer
  if (stats.observer > 0) {
    const stabilizationFactor = (stats.observer / total) * 30;
    overloadLevel = Math.max(5, overloadLevel - stabilizationFactor);
  }

  let status: "stable" | "recovering" | "overloaded" = "stable";
  if (overloadLevel > 80) status = "overloaded";
  else if (overloadLevel > 50) status = "recovering";

  return {
    status,
    lastUpdated: new Date(),
    dominantPersonality: stats.observer > activeTotal ? "observer" : dominantPersonality,
    overloadLevel: Math.floor(overloadLevel),
  };
};

const Index = () => {
  const [view, setView] = useState<ViewState>("hero");
  const [selectedPersonality, setSelectedPersonality] = useState<PersonalityId | null>(null);
  const [stats, setStats] = useState<PersonalityStats>(() => {
    const saved = localStorage.getItem("viro_stats");
    return saved ? JSON.parse(saved) : { aryan: 0, alexander: 0, vikram: 0, observer: 0 };
  });
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("viro_messages");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
    } catch (e) {
      return [];
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  // Persistence hooks
  useEffect(() => {
    localStorage.setItem("viro_stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem("viro_messages", JSON.stringify(messages));
  }, [messages]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleEnterChat = useCallback(() => {
    setView("select");
  }, []);

  const handleSelectPersonality = useCallback((personality: PersonalityId) => {
    setSelectedPersonality(personality);
    setView("chat");
  }, []);

  const handleSendMessage = useCallback((content: string) => {
    if (!selectedPersonality) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      personality: selectedPersonality,
      content,
      timestamp: new Date(),
      isUser: true,
    };

    // PIPELINE: Extract signals and calculate impact
    const signalImpact = extractSignals(content);

    // Update stats with multi-dimensional impact
    setStats(prev => {
      const newStats = { ...prev };
      // Primary personality always gets a base boost
      newStats[selectedPersonality] += 1;

      // Content-based signal boosts
      (Object.keys(signalImpact) as Array<keyof PersonalityStats>).forEach(key => {
        newStats[key] = Number((newStats[key] + (signalImpact[key] || 0)).toFixed(2));
      });

      return newStats;
    });

    // Add user message
    setMessages(prev => [...prev, userMessage]);

    // Generate AI response after a short delay
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: `ai-${Date.now()}`,
        personality: selectedPersonality,
        content: generateAIResponse(selectedPersonality, content),
        timestamp: new Date(),
        isUser: false,
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  }, [selectedPersonality]);

  const handleBack = useCallback(() => {
    if (view === "chat") {
      setView("select");
      setSelectedPersonality(null);
    } else if (view === "select" || view === "dashboard") {
      setView("hero");
    }
  }, [view]);

  const systemState = calculateSystemStatus(stats);

  // Daily Summary Persistence System
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const savedSummaries = localStorage.getItem("viro_history");
    const summaries: Record<string, DailySummary> = savedSummaries ? JSON.parse(savedSummaries) : {};

    // Only archive if there's actual activity
    const totalActivity = stats.aryan + stats.alexander + stats.vikram + stats.observer;

    if (totalActivity > 0) {
      const summary: DailySummary = {
        date: today,
        dominantPersonality: systemState.dominantPersonality,
        overloadLevel: systemState.overloadLevel,
        status: systemState.status,
      };

      summaries[today] = summary;
      localStorage.setItem("viro_history", JSON.stringify(summaries));
    }
  }, [systemState, stats]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Loading Curtain */}
      {isLoading && <LoadingCurtain onComplete={handleLoadingComplete} />}

      {/* Navigation */}
      <nav className="fixed top-4 left-4 right-4 z-50 flex justify-between items-center pointer-events-none">
        <div
          className="px-4 py-2 pointer-events-auto cursor-pointer"
          onClick={() => setView("hero")}
        >
          <span className="font-bold tracking-tight text-xl bg-gradient-to-r from-primary to-aryan bg-clip-text text-transparent">VIRO</span>
        </div>

        <div className="flex gap-2 pointer-events-auto">
          {view !== "hero" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setView("hero")}
              className="bg-card/90 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-card shadow-[0_0_15px_hsl(var(--primary)/0.1)]"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("dashboard")}
            className="bg-card/90 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-card shadow-[0_0_15px_hsl(var(--primary)/0.1)]"
          >
            <LayoutDashboard className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {view === "hero" && <HeroSection onEnterChat={handleEnterChat} />}

        {view === "select" && (
          <div className="min-h-screen flex items-center justify-center p-6">
            <PersonalitySelector onSelect={handleSelectPersonality} />
          </div>
        )}

        {view === "chat" && selectedPersonality && (
          <div className="min-h-screen flex items-center justify-center p-6 pt-20">
            <ChatInterface
              personality={selectedPersonality}
              messages={messages.filter(m => m.personality === selectedPersonality || !m.isUser)}
              onSendMessage={handleSendMessage}
              onBack={handleBack}
            />
          </div>
        )}

        {view === "dashboard" && (
          <div className="min-h-screen pt-20">
            <Dashboard
              stats={stats}
              systemState={systemState}
              messages={messages}
              onBack={handleBack}
            />
          </div>
        )}
      </main>

    </div>
  );
};

export default Index;
