import { PersonalityStats } from "@/types/personality";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

interface PersonalityChartProps {
  stats: PersonalityStats;
  mode: "core" | "custom";
}

const PERSONALITY_COLORS: Record<string, string> = {
  aryan: "hsl(220, 90%, 55%)",
  alexander: "hsl(260, 80%, 55%)",
  vikram: "hsl(280, 70%, 50%)",
  observer: "hsl(200, 100%, 50%)",
};

const PERSONALITY_NAMES: Record<string, string> = {
  aryan: "Aryan",
  alexander: "Alexander",
  vikram: "Vikram Aditya",
  observer: "Observer",
};

const PersonalityChart = ({ stats, mode }: PersonalityChartProps) => {
  const coreIds = ["aryan", "alexander", "vikram", "observer"];

  const data = Object.entries(stats)
    .filter(([id]) => mode === "core" ? coreIds.includes(id) : !coreIds.includes(id))
    .map(([id, value]) => ({
      id,
      name: PERSONALITY_NAMES[id] || id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
      value
    }))
    .filter(item => item.value > 0);

  const total = data.reduce((acc, item) => acc + item.value, 0);

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500",
          mode === "core" ? "bg-muted shadow-[0_0_20px_rgba(255,255,255,0.05)]" : "bg-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
        )}>
          <span className="text-2xl">📊</span>
        </div>
        <p className="text-muted-foreground">No {mode} data recorded</p>
        <p className="text-xs text-muted-foreground/70 mt-1 max-w-[200px] mx-auto">
          {mode === "core"
            ? "Initialize core systems to see intelligence distribution"
            : "Create and interact with custom states to see their metrics"}
        </p>
      </div>
    );
  }

  const getColor = (id: string) => {
    if (PERSONALITY_COLORS[id]) return PERSONALITY_COLORS[id];
    // Generate a color based on ID string
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash) % 360;
    return `hsl(${h}, 70%, 55%)`;
  };

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={getColor(entry.id)}
                style={{
                  filter: `drop-shadow(0 0 8px ${getColor(entry.id)}40)`,
                }}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(225, 25%, 7%)",
              border: "1px solid hsl(225, 15%, 18%)",
              borderRadius: "8px",
            }}
            itemStyle={{ color: "hsl(210, 20%, 90%)" }}
            formatter={(value: number) => [`${value} units`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 max-h-32 overflow-y-auto p-2 scrollbar-thin">
        {data.map((entry) => (
          <div key={entry.id} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: getColor(entry.id) }}
            />
            <span className="text-[10px] text-muted-foreground whitespace-nowrap">
              {entry.name}: <span className="text-foreground font-semibold">{Math.round((entry.value / total) * 100)}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonalityChart;
