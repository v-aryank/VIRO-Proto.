import { SystemState } from "@/types/personality";
import { cn } from "@/lib/utils";
import { Shield, AlertTriangle, RefreshCw } from "lucide-react";

interface SystemStatusProps {
  systemState: SystemState;
}

const SystemStatus = ({ systemState }: SystemStatusProps) => {
  const getStatusConfig = () => {
    switch (systemState.status) {
      case "stable":
        return {
          icon: Shield,
          label: "System Stable",
          description: "Core A is maintaining balance",
          colorClass: "text-primary border-primary/30 bg-primary/10",
          glowClass: "shadow-[0_0_20px_hsl(var(--primary)/0.3)]",
        };
      case "recovering":
        return {
          icon: RefreshCw,
          label: "Recovering",
          description: "System is rebalancing",
          colorClass: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
          glowClass: "shadow-[0_0_20px_rgba(250,204,21,0.3)]",
        };
      case "overloaded":
        return {
          icon: AlertTriangle,
          label: "Overloaded",
          description: "High emotional activity detected",
          colorClass: "text-destructive border-destructive/30 bg-destructive/10",
          glowClass: "shadow-[0_0_20px_hsl(var(--destructive)/0.3)]",
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className="space-y-4">
      {/* Status Badge */}
      <div
        className={cn(
          "flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300",
          config.colorClass,
          config.glowClass
        )}
      >
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          config.colorClass
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-semibold">{config.label}</h4>
          <p className="text-xs opacity-80">{config.description}</p>
        </div>
      </div>

      {/* Core A Indicator */}
      <div className="p-4 rounded-xl bg-card border border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">Core A Status</span>
          <span className="text-2xl font-bold text-primary">A</span>
        </div>

        {/* Overload meter */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">System Load</span>
            <span className={cn(
              systemState.overloadLevel > 70 ? "text-destructive" :
                systemState.overloadLevel > 40 ? "text-yellow-400" : "text-primary"
            )}>
              {systemState.overloadLevel}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-500 rounded-full",
                systemState.overloadLevel > 70 ? "bg-destructive" :
                  systemState.overloadLevel > 40 ? "bg-yellow-400" : "bg-primary"
              )}
              style={{ width: `${systemState.overloadLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <p className="text-xs text-muted-foreground text-center">
        Last updated: {new Date(systemState.lastUpdated).toLocaleTimeString()}
      </p>
    </div>
  );
};

export default SystemStatus;
