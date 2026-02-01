import { PersonalityStats, SystemState, ChatMessage } from "@/types/personality";
import PersonalityChart from "./PersonalityChart";
import SystemStatus from "./SystemStatus";
import ActivityTimeline from "./ActivityTimeline";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, ArrowLeft } from "lucide-react";

interface DashboardProps {
  stats: PersonalityStats;
  systemState: SystemState;
  messages: ChatMessage[];
  onBack: () => void;
}

const Dashboard = ({ stats, systemState, messages, onBack }: DashboardProps) => {
  const totalMessages = stats.aryan + stats.alexander + stats.vikram;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Analytics Dashboard</h2>
            <p className="text-sm text-muted-foreground">
              {totalMessages} total observations recorded
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personality Distribution */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Personality Distribution
          </h3>
          <PersonalityChart stats={stats} />
        </div>

        {/* System Status */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Core System Status
          </h3>
          <SystemStatus systemState={systemState} />
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Recent Activity
          </h3>
          <ActivityTimeline messages={messages} />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-aryan/10 border border-aryan/30">
          <p className="text-xs text-aryan/80 mb-1">Aryan Mode</p>
          <p className="text-2xl font-bold text-aryan">{stats.aryan}</p>
          <p className="text-xs text-muted-foreground">observations</p>
        </div>
        <div className="p-4 rounded-xl bg-alexander/10 border border-alexander/30">
          <p className="text-xs text-alexander/80 mb-1">Alexander Mode</p>
          <p className="text-2xl font-bold text-alexander">{stats.alexander}</p>
          <p className="text-xs text-muted-foreground">observations</p>
        </div>
        <div className="p-4 rounded-xl bg-vikram/10 border border-vikram/30">
          <p className="text-xs text-vikram/80 mb-1">Vikram Mode</p>
          <p className="text-2xl font-bold text-vikram">{stats.vikram}</p>
          <p className="text-xs text-muted-foreground">observations</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
