import { Goal, GoalStatus } from "./types";

const STORAGE_KEY = "microgoal-goals";

function loadGoals(): Goal[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveGoals(goals: Goal[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}

export function getGoals(): Goal[] {
  return loadGoals();
}

export function addGoal(goal: Omit<Goal, "id" | "createdAt" | "status">): Goal {
  const goals = loadGoals();
  const newGoal: Goal = {
    ...goal,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  goals.push(newGoal);
  saveGoals(goals);
  return newGoal;
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;
  goals[idx] = { ...goals[idx], ...updates };
  saveGoals(goals);
  return goals[idx];
}

export function deleteGoal(id: string) {
  const goals = loadGoals().filter((g) => g.id !== id);
  saveGoals(goals);
}

export function toggleGoalStatus(id: string): Goal | null {
  const goals = loadGoals();
  const idx = goals.findIndex((g) => g.id === id);
  if (idx === -1) return null;
  goals[idx].status = goals[idx].status === "pending" ? "completed" : "pending";
  saveGoals(goals);
  return goals[idx];
}

export function getStats(goals: Goal[]) {
  const total = goals.length;
  const completed = goals.filter((g) => g.status === "completed").length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // Streak: consecutive days with at least one completed goal
  const today = new Date();
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayStr = d.toISOString().split("T")[0];
    const hasCompleted = goals.some(
      (g) => g.status === "completed" && g.createdAt.startsWith(dayStr)
    );
    if (hasCompleted) streak++;
    else if (i > 0) break;
  }

  return { total, completed, pending, percentage, streak };
}
