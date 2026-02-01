import { useState, useCallback } from "react";
import HeroSection from "@/components/HeroSection";
import PersonalitySelector from "@/components/PersonalitySelector";
import ChatInterface from "@/components/ChatInterface";
import Dashboard from "@/components/Dashboard";
import { Button } from "@/components/ui/button";
import { PersonalityId, ChatMessage, PersonalityStats, SystemState } from "@/types/personality";
import { LayoutDashboard, Home } from "lucide-react";

type ViewState = "hero" | "select" | "chat" | "dashboard";

// AI response generator based on personality
const generateAIResponse = (personality: PersonalityId, userMessage: string): string => {
  const responses: Record<PersonalityId, string[]> = {
    aryan: [
      "I've analyzed your input. This reflects strategic thinking. What specific logical patterns are you noticing?",
      "Interesting observation. Your analytical approach is clear. How would you optimize this situation?",
      "The data suggests focused mental activity. What conclusions are you drawing from this experience?",
    ],
    alexander: [
      "I sense determination in your words. What challenge are you preparing to overcome?",
      "Your warrior spirit is evident. Stand firm in your convictions. What drives this resolve?",
      "There's strength in what you've shared. How will you channel this energy into action?",
    ],
    vikram: [
      "I feel the emotion in your words. Allow yourself to experience this fully. What does your heart tell you?",
      "There's beauty in your expression. Creativity flows through you. What inspires this feeling?",
      "Your soul speaks freely. Embrace this moment of connection. What dreams are calling to you?",
    ],
  };

  const personalityResponses = responses[personality];
  return personalityResponses[Math.floor(Math.random() * personalityResponses.length)];
};

// Calculate system status based on activity
const calculateSystemStatus = (stats: PersonalityStats): SystemState => {
  const total = stats.aryan + stats.alexander + stats.vikram;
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
  const dominantPersonality: PersonalityId = ["aryan", "alexander", "vikram"][dominantIndex] as PersonalityId;

  // Calculate overload based on message frequency and imbalance
  const imbalance = (max / total) * 100;
  const overloadLevel = Math.min(100, Math.floor(imbalance * 0.8 + (total * 2)));

  let status: "stable" | "recovering" | "overloaded" = "stable";
  if (overloadLevel > 70) status = "overloaded";
  else if (overloadLevel > 40) status = "recovering";

  return {
    status,
    lastUpdated: new Date(),
    dominantPersonality,
    overloadLevel,
  };
};

const Index = () => {
  const [view, setView] = useState<ViewState>("hero");
  const [selectedPersonality, setSelectedPersonality] = useState<PersonalityId | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [stats, setStats] = useState<PersonalityStats>({ aryan: 0, alexander: 0, vikram: 0 });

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

    // Update stats
    setStats(prev => ({
      ...prev,
      [selectedPersonality]: prev[selectedPersonality] + 1,
    }));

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

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      {view !== "hero" && (
        <nav className="fixed top-4 right-4 z-50 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("hero")}
            className="bg-card/80 backdrop-blur-sm border-border hover:border-primary"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView("dashboard")}
            className="bg-card/80 backdrop-blur-sm border-border hover:border-primary"
          >
            <LayoutDashboard className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        </nav>
      )}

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

      {/* Dashboard quick access from hero */}
      {view === "hero" && messages.length > 0 && (
        <Button
          onClick={() => setView("dashboard")}
          className="fixed bottom-8 right-8 bg-card/80 backdrop-blur-sm border border-border hover:border-primary shadow-lg"
          variant="outline"
        >
          <LayoutDashboard className="w-4 h-4 mr-2" />
          View Dashboard
        </Button>
      )}
    </div>
  );
};

export default Index;
