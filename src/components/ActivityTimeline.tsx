import { ChatMessage, PERSONALITIES } from "@/types/personality";
import { cn } from "@/lib/utils";

interface ActivityTimelineProps {
  messages: ChatMessage[];
}

const ActivityTimeline = ({ messages }: ActivityTimelineProps) => {
  const recentMessages = messages.slice(-5).reverse();

  if (recentMessages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
          <span className="text-xl">📝</span>
        </div>
        <p className="text-sm text-muted-foreground">No activity yet</p>
      </div>
    );
  }

  const getColorClasses = (personalityId: string) => {
    switch (personalityId) {
      case "aryan":
        return {
          border: "border-l-aryan",
          bg: "bg-aryan/10",
          text: "text-aryan",
        };
      case "alexander":
        return {
          border: "border-l-alexander",
          bg: "bg-alexander/10",
          text: "text-alexander",
        };
      case "vikram":
        return {
          border: "border-l-vikram",
          bg: "bg-vikram/10",
          text: "text-vikram",
        };
      default:
        return {
          border: "border-l-primary",
          bg: "bg-primary/10",
          text: "text-primary",
        };
    }
  };

  return (
    <div className="space-y-3">
      {recentMessages.map((message, index) => {
        const colors = getColorClasses(message.personality);
        const personality = PERSONALITIES[message.personality];

        return (
          <div
            key={message.id}
            className={cn(
              "relative pl-4 py-3 pr-3 rounded-r-lg border-l-4 transition-all duration-300",
              colors.border,
              colors.bg,
              "animate-fade-in-up"
            )}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{personality.icon}</span>
                  <span className={cn("text-xs font-medium", colors.text)}>
                    {personality.name}
                  </span>
                </div>
                <p className="text-sm text-foreground line-clamp-2">
                  {message.content}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActivityTimeline;
