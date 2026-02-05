import { PersonalityStats } from "@/types/personality";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface PersonalityChartProps {
  stats: PersonalityStats;
}

const PERSONALITY_COLORS = {
  aryan: "hsl(220, 90%, 55%)",
  alexander: "hsl(260, 80%, 55%)",
  vikram: "hsl(280, 70%, 50%)",
  observer: "hsl(200, 100%, 50%)",
};

const PERSONALITY_NAMES = {
  aryan: "Aryan",
  alexander: "Alexander",
  vikram: "Vikram Aditya",
  observer: "Observer",
};

const PersonalityChart = ({ stats }: PersonalityChartProps) => {
  const data = [
    { name: "Aryan", value: stats.aryan, id: "aryan" },
    { name: "Alexander", value: stats.alexander, id: "alexander" },
    { name: "Vikram Aditya", value: stats.vikram, id: "vikram" },
    { name: "Observer", value: stats.observer, id: "observer" },
  ].filter(item => item.value > 0);

  const total = stats.aryan + stats.alexander + stats.vikram + stats.observer;

  if (total === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <span className="text-2xl">📊</span>
        </div>
        <p className="text-muted-foreground">No data yet</p>
        <p className="text-xs text-muted-foreground/70 mt-1">
          Start chatting to see personality distribution
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={PERSONALITY_COLORS[entry.id as keyof typeof PERSONALITY_COLORS]}
                style={{
                  filter: `drop-shadow(0 0 8px ${PERSONALITY_COLORS[entry.id as keyof typeof PERSONALITY_COLORS]}60)`,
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
            formatter={(value: number) => [`${value} messages`, ""]}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {Object.entries(PERSONALITY_NAMES).map(([id, name]) => (
          <div key={id} className="text-center">
            <div
              className="w-3 h-3 rounded-full mx-auto mb-1"
              style={{ backgroundColor: PERSONALITY_COLORS[id as keyof typeof PERSONALITY_COLORS] }}
            />
            <p className="text-xs text-muted-foreground">{name}</p>
            <p className="text-sm font-semibold text-foreground">
              {Math.round((stats[id as keyof PersonalityStats] / total) * 100) || 0}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonalityChart;
