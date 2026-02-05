export type PersonalityId = "aryan" | "alexander" | "vikram" | "observer";

export interface Personality {
  id: PersonalityId;
  name: string;
  description: string;
  traits: string[];
  color: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  personality: PersonalityId;
  content: string;
  timestamp: Date;
  isUser: boolean;
}

export interface PersonalityStats {
  aryan: number;
  alexander: number;
  vikram: number;
  observer: number;
}

export type SystemStatus = "stable" | "recovering" | "overloaded";

export interface SystemState {
  status: SystemStatus;
  lastUpdated: Date;
  dominantPersonality: PersonalityId | null;
  overloadLevel: number; // 0-100
}

export const PERSONALITIES: Record<PersonalityId, Personality> = {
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
  dominantPersonality: PersonalityId | null;
  overloadLevel: number;
  status: SystemStatus;
}
