export type PersonalityId = "aryan" | "alexander" | "vikram" | "observer" | string;

export interface Personality {
  id: string; // Changed from PersonalityId to string for dynamic support
  name: string;
  description: string;
  traits: string[];
  color: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  personality: string; // Changed from PersonalityId to string
  content: string;
  timestamp: Date;
  isUser: boolean;
}

export type PersonalityStats = Record<string, number>;

export type SystemStatus = "stable" | "recovering" | "overloaded";

export interface SystemState {
  status: SystemStatus;
  lastUpdated: Date;
  dominantPersonality: string | null;
  overloadLevel: number; // 0-100
}

export const DEFAULT_PERSONALITIES: Record<string, Personality> = {
  aryan: {
    id: "aryan",
    name: "Aryan",
    description: "Intelligence, Logic, Planning, Focus, Discipline",
    traits: ["Intelligence", "Brain Power", "Logic", "Planning", "Focus", "Discipline"],
    color: "aryan",
    icon: "🧠",
  },
  alexander: {
    id: "alexander",
    name: "Alexander",
    description: "Bravery, Fearlessness, Fighter Mindset, Justice, Confidence",
    traits: ["Bravery", "Fearlessness", "Fighter Mindset", "Justice", "Punisher Energy", "Confidence"],
    color: "alexander",
    icon: "⚔️",
  },
  vikram: {
    id: "vikram",
    name: "Vikram Aditya",
    description: "Love, Freedom, Emotion, Creativity, Romance",
    traits: ["Love", "Freedom", "Emotion", "Creativity", "Romance", "Escape"],
    color: "vikram",
    icon: "💜",
  },
  observer: {
    id: "observer",
    name: "Observer (Neutral)",
    description: "Neutral Observation, Data Analysis, Bias Suppression",
    traits: ["Neutrality", "Pure Data", "Observation", "Safety", "Analysis"],
    color: "primary",
    icon: "👁️",
  },
};

export interface DailySummary {
  date: string;
  dominantPersonality: string | null;
  overloadLevel: number;
  status: SystemStatus;
}
