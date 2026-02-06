import { useState, useMemo } from "react";
import { Personality, PersonalityStats, SystemState, ChatMessage, DailySummary, DEFAULT_PERSONALITIES } from "@/types/personality";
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
  personalities: Record<string, Personality>;
  onBack: () => void;
}

const Dashboard = ({ stats, systemState, messages, personalities, onBack }: DashboardProps) => {
  const [compareDateA, setCompareDateA] = useState<string>("");
  const [compareDateB, setCompareDateB] = useState<string>("");

  const totalMessages = Object.values(stats).reduce((acc, val) => acc + val, 0);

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
              {totalMessages.toFixed(1)} total system units recorded
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="space-y-6">
        {/* Core Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Core Distribution */}
          <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Core Distribution
            </h3>
            <PersonalityChart stats={stats} mode="core" />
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
            <ActivityTimeline messages={messages} personalities={personalities} />
          </div>
        </div>

        {/* Custom Analytics Row - Only if custom characters have data */}
        {Object.entries(stats).filter(([id, val]) => !DEFAULT_PERSONALITIES[id] && val > 0).length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="lg:col-span-1 p-6 rounded-2xl bg-card border border-purple-500/20 bg-gradient-to-br from-card to-purple-500/5">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                Custom Intelligence Mapping
              </h3>
              <PersonalityChart stats={stats} mode="custom" />
            </div>

            <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-purple-500/20 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <BarChart2 className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground">Custom State Analytics</h4>
                  <p className="text-sm text-muted-foreground">Unique observation vectors identified outside core system parameters</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(stats)
                  .filter(([id, val]) => !DEFAULT_PERSONALITIES[id] && val > 0)
                  .map(([id, val]) => (
                    <div key={id} className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <p className="text-[10px] font-bold text-purple-400 uppercase tracking-tighter mb-1">{personalities[id]?.name || id}</p>
                      <p className="text-xl font-bold">{val.toFixed(1)}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Units recorded</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stats Summary - Separated */}
      <div className="mt-8 space-y-8">
        {/* Core Systems */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Core Intelligence Systems
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["aryan", "alexander", "vikram", "observer"].map((id) => {
              const val = stats[id] || 0;
              const p = personalities[id] || DEFAULT_PERSONALITIES[id];

              return (
                <div key={id} className={cn(
                  "p-4 rounded-xl border transition-all hover:scale-105",
                  id === 'aryan' && "bg-aryan/10 border-aryan/30",
                  id === 'alexander' && "bg-alexander/10 border-alexander/30",
                  id === 'vikram' && "bg-vikram/10 border-vikram/30",
                  id === 'observer' && "bg-primary/10 border-primary/30"
                )}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm">{p?.icon}</span>
                    <p className={cn("text-xs font-bold uppercase tracking-tighter opacity-80",
                      id === 'aryan' && "text-aryan",
                      id === 'alexander' && "text-alexander",
                      id === 'vikram' && "text-vikram",
                      id === 'observer' && "text-primary"
                    )}>{p?.name || id}</p>
                  </div>
                  <p className={cn("text-2xl font-bold",
                    id === 'aryan' && "text-aryan",
                    id === 'alexander' && "text-alexander",
                    id === 'vikram' && "text-vikram",
                    id === 'observer' && "text-primary"
                  )}>{val.toFixed(1)}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-semibold">units</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom States */}
        {Object.entries(stats).filter(([id, val]) => !DEFAULT_PERSONALITIES[id] && val > 0).length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              Custom Observation States
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {Object.entries(stats)
                .filter(([id, val]) => !DEFAULT_PERSONALITIES[id] && val > 0)
                .map(([id, val]) => {
                  const p = personalities[id];

                  return (
                    <div key={id} className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/10 transition-all hover:scale-105">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{p?.icon || "👤"}</span>
                        <p className="text-xs font-bold uppercase tracking-tighter text-purple-400 opacity-80">{p?.name || id}</p>
                      </div>
                      <p className="text-2xl font-bold text-purple-400">{val.toFixed(1)}</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">units</p>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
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
                const personality = day.dominantPersonality ? personalities[day.dominantPersonality] : null;
                const isDefault = personality && !!DEFAULT_PERSONALITIES[personality.id];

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
                            !isDefault && "text-purple-400"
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
                    <span className="text-4xl block mb-2">{summaryA.dominantPersonality ? personalities[summaryA.dominantPersonality]?.icon : "❓"}</span>
                    <h4 className="font-bold text-xl">{summaryA.dominantPersonality ? personalities[summaryA.dominantPersonality]?.name : "Unknown"}</h4>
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
                    <span className="text-4xl block mb-2">{summaryB.dominantPersonality ? personalities[summaryB.dominantPersonality]?.icon : "❓"}</span>
                    <h4 className="font-bold text-xl">{summaryB.dominantPersonality ? personalities[summaryB.dominantPersonality]?.name : "Unknown"}</h4>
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
