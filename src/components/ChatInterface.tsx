import { useState, useRef, useEffect } from "react";
import { Personality, ChatMessage } from "@/types/personality";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, ArrowLeft, User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInterfaceProps {
  personality: Personality;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  onBack: () => void;
}

const ChatInterface = ({ personality: currentPersonality, messages, onSendMessage, onBack }: ChatInterfaceProps) => {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  const getPersonalityColorClass = (id: string) => {
    switch (id) {
      case "aryan": return "border-aryan bg-aryan/10";
      case "alexander": return "border-alexander bg-alexander/10";
      case "vikram": return "border-vikram bg-vikram/10";
      default: return "border-purple-500 bg-purple-500/10";
    }
  };

  const getPersonalityTextClass = (id: string) => {
    switch (id) {
      case "aryan": return "text-aryan";
      case "alexander": return "text-alexander";
      case "vikram": return "text-vikram";
      default: return "text-purple-400";
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-w-3xl mx-auto">
      {/* Header */}
      <div className={cn(
        "flex items-center gap-4 p-4 border-b border-border rounded-t-xl",
        "bg-card/50 backdrop-blur-sm"
      )}>
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center border-2",
          getPersonalityColorClass(currentPersonality.id)
        )}>
          <span className="text-xl">{currentPersonality.icon}</span>
        </div>

        <div>
          <h3 className={cn("font-semibold", getPersonalityTextClass(currentPersonality.id))}>
            Speaking as {currentPersonality.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            Observation session active
          </p>
        </div>

        <div className={cn(
          "ml-auto px-3 py-1 rounded-full text-xs font-medium border",
          getPersonalityColorClass(currentPersonality.id),
          getPersonalityTextClass(currentPersonality.id)
        )}>
          {currentPersonality.id.toUpperCase()}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-card/30">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2",
              getPersonalityColorClass(currentPersonality.id)
            )}>
              <Bot className={cn("w-8 h-8", getPersonalityTextClass(currentPersonality.id))} />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">
              Begin Your Observation
            </h4>
            <p className="text-sm text-muted-foreground max-w-sm">
              Share your thoughts, feelings, or experiences. The system will observe and track patterns in your {currentPersonality.name} state.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3 animate-fade-in-up",
              message.isUser ? "justify-end" : "justify-start"
            )}
          >
            {!message.isUser && (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}

            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 whitespace-pre-wrap border",
                message.isUser
                  ? cn("rounded-br-md", getPersonalityColorClass(message.personality))
                  : "bg-muted/80 backdrop-blur-sm rounded-bl-md border-border/50 shadow-sm"
              )}
            >
              <p className={cn(
                "text-sm leading-relaxed",
                !message.isUser && "font-mono text-[13px]"
              )}>
                {message.content}
              </p>
              <span className="text-xs text-muted-foreground mt-1 block">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>

            {message.isUser && (
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border",
                getPersonalityColorClass(message.personality)
              )}>
                <User className={cn("w-4 h-4", getPersonalityTextClass(message.personality))} />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-border bg-card/50 backdrop-blur-sm rounded-b-xl"
      >
        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Share your thoughts..."
            className="flex-1 bg-muted/50 border-border focus:border-primary"
          />
          <Button
            type="submit"
            disabled={!input.trim()}
            className={cn(
              "px-6 transition-all duration-300",
              currentPersonality.id === "aryan" && "bg-aryan hover:bg-aryan/90",
              currentPersonality.id === "alexander" && "bg-alexander hover:bg-alexander/90",
              currentPersonality.id === "vikram" && "bg-vikram hover:bg-vikram/90",
              !["aryan", "alexander", "vikram", "observer"].includes(currentPersonality.id) && "bg-purple-600 hover:bg-purple-700"
            )}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;
