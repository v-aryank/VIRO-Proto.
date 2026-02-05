import { useState, useMemo } from "react";
import { PersonalityStats, SystemState, ChatMessage, DailySummary, PERSONALITIES } from "@/types/personality";
import PersonalityChart from "./PersonalityChart";
import SystemStatus from "./SystemStatus";
import ActivityTimeline from "./ActivityTimeline";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, ArrowLeft, Calendar, BarChart2, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardProps {
  stats: PersonalityStats;
  systemState: SystemState;
  messages: ChatMessage[];
  onBack: () => void;
}

const Dashboard = ({ stats, systemState, messages, onBack }: DashboardProps) => {
  const [compareDateA, setCompareDateA] = useState<string>("");
  const [compareDateB, setCompareDateB] = useState<string>("");

  const totalMessages = stats.aryan + stats.alexander + stats.vikram + stats.observer;

  const history: Record<string, DailySummary> = useMemo(() => {
    const saved = localStorage.getItem("viro_history");
    return saved ? JSON.parse(saved) : {};
  }, []);

  const sortedDates = useMemo(() => {
    return Object.keys(history).sort((a, b) => b.localeCompare(a));
  }, [history]);

  const summaryA = compareDateA ? history[compareDateA] : null;
  const summaryB = compareDateB ? history[compareDateB] : null;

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

      {/* Stats Summary - Restored */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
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
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/30">
          <p className="text-xs text-primary/80 mb-1">Observer Mode</p>
          <p className="text-2xl font-bold text-primary">{stats.observer}</p>
          <p className="text-xs text-muted-foreground">observations</p>
        </div>
      </div>

      {/* Daily History Table */}
      <div className="mt-8 p-6 rounded-2xl bg-card border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          System Observation History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border/50 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <th className="pb-3 pl-2">Date</th>
                <th className="pb-3">Dominant Intelligence</th>
                <th className="pb-3 text-center">Load</th>
                <th className="pb-3 pr-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {sortedDates.map((date) => {
                const day = history[date];
                const personality = day.dominantPersonality ? PERSONALITIES[day.dominantPersonality] : null;
                return (
                  <tr key={date} className="group hover:bg-muted/30 transition-colors">
                    <td className="py-4 pl-2 text-sm font-medium">{date}</td>
                    <td className="py-4">
                      {personality ? (
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{personality.icon}</span>
                          <span className={cn("text-xs font-semibold",
                            day.dominantPersonality === 'aryan' && "text-aryan",
                            day.dominantPersonality === 'alexander' && "text-alexander",
                            day.dominantPersonality === 'vikram' && "text-vikram",
                            day.dominantPersonality === 'observer' && "text-primary",
                          )}>
                            {personality.name}
                          </span>
                        </div>
                      ) : "None"}
                    </td>
                    <td className="py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn("h-full", day.overloadLevel > 70 ? "bg-destructive" : "bg-primary")}
                            style={{ width: `${day.overloadLevel}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono">{day.overloadLevel}%</span>
                      </div>
                    </td>
                    <td className="py-4 pr-2 text-right">
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded-full border uppercase font-bold tracking-tighter",
                        day.status === "stable" && "bg-primary/5 border-primary/20 text-primary/80",
                        day.status === "recovering" && "bg-yellow-400/5 border-yellow-400/20 text-yellow-400/80",
                        day.status === "overloaded" && "bg-destructive/5 border-destructive/20 text-destructive/80"
                      )}>
                        {day.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {sortedDates.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-muted-foreground text-sm italic">
                    No archived history detected. Summaries are generated at end-of-cycle.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison Tool */}
      {sortedDates.length >= 2 && (
        <div className="mt-8 p-6 rounded-2xl bg-card border border-border bg-gradient-to-br from-card to-muted/20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-primary" />
              Comparative Intelligence Analysis
            </h3>
            <div className="flex gap-2">
              <select
                value={compareDateA}
                onChange={(e) => setCompareDateA(e.target.value)}
                className="bg-background border border-border text-xs rounded-md px-2 py-1 outline-none focus:border-primary/50"
              >
                <option value="">Select Date A</option>
                {sortedDates.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select
                value={compareDateB}
                onChange={(e) => setCompareDateB(e.target.value)}
                className="bg-background border border-border text-xs rounded-md px-2 py-1 outline-none focus:border-primary/50"
              >
                <option value="">Select Date B</option>
                {sortedDates.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block opacity-20">
              <BarChart2 className="w-12 h-12 text-primary" />
            </div>

            {/* Comparison Side A */}
            <div className={cn("p-6 rounded-xl border transition-all duration-500",
              summaryA ? "bg-background/40 border-border" : "border-dashed border-border/40 opacity-50")}>
              {summaryA ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-muted-foreground uppercase">{compareDateA}</span>
                    <span className="text-xs text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">T-VEC-{summaryA.overloadLevel}</span>
                  </div>
                  <div className="text-center py-4">
                    <span className="text-4xl block mb-2">{summaryA.dominantPersonality ? PERSONALITIES[summaryA.dominantPersonality].icon : "❓"}</span>
                    <h4 className="font-bold text-xl">{summaryA.dominantPersonality ? PERSONALITIES[summaryA.dominantPersonality].name : "Unknown"}</h4>
                    <p className="text-xs text-muted-foreground">Dominant Intelligence Mapping</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Equilibrium Index</span>
                      <span className="font-mono">{100 - summaryA.overloadLevel}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${100 - summaryA.overloadLevel}%` }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-40 flex items-center justify-center text-sm text-muted-foreground italic">
                  Select baseline observation
                </div>
              )}
            </div>

            {/* Comparison Side B */}
            <div className={cn("p-6 rounded-xl border transition-all duration-500",
              summaryB ? "bg-background/40 border-border" : "border-dashed border-border/40 opacity-50")}>
              {summaryB ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-muted-foreground uppercase">{compareDateB}</span>
                    <span className="text-xs text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">T-VEC-{summaryB.overloadLevel}</span>
                  </div>
                  <div className="text-center py-4">
                    <span className="text-4xl block mb-2">{summaryB.dominantPersonality ? PERSONALITIES[summaryB.dominantPersonality].icon : "❓"}</span>
                    <h4 className="font-bold text-xl">{summaryB.dominantPersonality ? PERSONALITIES[summaryB.dominantPersonality].name : "Unknown"}</h4>
                    <p className="text-xs text-muted-foreground">Dominant Intelligence Mapping</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Equilibrium Index</span>
                      <span className="font-mono">{100 - summaryB.overloadLevel}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${100 - summaryB.overloadLevel}%` }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-40 flex items-center justify-center text-sm text-muted-foreground italic">
                  Select secondary observation
                </div>
              )}
            </div>
          </div>

          {summaryA && summaryB && (
            <div className="mt-8 pt-6 border-t border-border/50 text-center">
              <p className="text-xs text-muted-foreground">
                <span className="text-primary font-bold">ANALYTIC DELTA: </span>
                {Math.abs(summaryA.overloadLevel - summaryB.overloadLevel)}% load variance detected.
                Intelligence focus shifted from <span className="text-foreground font-bold italic">{summaryA.dominantPersonality}</span> to <span className="text-foreground font-bold italic">{summaryB.dominantPersonality}</span>.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
