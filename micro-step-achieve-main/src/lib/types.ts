export type GoalStatus = "pending" | "completed";

export type GoalCategory = "health" | "study" | "work" | "fitness" | "personal" | string;

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  deadline: string;
  status: GoalStatus;
  createdAt: string;
}

export const DEFAULT_CATEGORIES: GoalCategory[] = [
  "health",
  "study",
  "work",
  "fitness",
  "personal",
];

export const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  health: { bg: "bg-success/15", text: "text-success" },
  study: { bg: "bg-primary/15", text: "text-primary" },
  work: { bg: "bg-accent/15", text: "text-accent" },
  fitness: { bg: "bg-warning/15", text: "text-warning" },
  personal: { bg: "bg-destructive/15", text: "text-destructive" },
};

export const CATEGORY_ICONS: Record<string, string> = {
  health: "🏥",
  study: "📚",
  work: "💼",
  fitness: "💪",
  personal: "🌟",
};
