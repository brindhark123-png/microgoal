import { useState, useCallback } from "react";
import { Target, CheckCircle2, Clock, Flame, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import StatCard from "@/components/StatCard";
import GoalCard from "@/components/GoalCard";
import GoalDialog from "@/components/GoalDialog";
import { getGoals, addGoal, updateGoal, deleteGoal, toggleGoalStatus, getStats } from "@/lib/goals-store";
import { Goal } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";

export default function Dashboard() {
  const [goals, setGoals] = useState<Goal[]>(getGoals);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const refresh = useCallback(() => setGoals(getGoals()), []);
  const stats = getStats(goals);

  const handleSave = (data: { title: string; description: string; category: string; deadline: string }) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, data);
    } else {
      addGoal(data);
    }
    setEditingGoal(null);
    refresh();
  };

  const handleToggle = (id: string) => { toggleGoalStatus(id); refresh(); };
  const handleDelete = (id: string) => { deleteGoal(id); refresh(); };
  const handleEdit = (goal: Goal) => { setEditingGoal(goal); setDialogOpen(true); };

  const recentGoals = goals.slice(-5).reverse();

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Your daily progress at a glance</p>
        </div>
        <Button onClick={() => { setEditingGoal(null); setDialogOpen(true); }} className="gradient-primary border-0">
          <Plus className="w-4 h-4 mr-2" /> New Goal
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Goals" value={stats.total} icon={Target} />
        <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} variant="primary" />
        <StatCard label="Pending" value={stats.pending} icon={Clock} />
        <StatCard label="Day Streak" value={stats.streak} icon={Flame} variant="accent" />
      </div>

      {/* Progress */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-xl p-5 shadow-card border border-border mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Overall Progress</span>
          <span className="text-sm font-bold text-primary">{stats.percentage}%</span>
        </div>
        <Progress value={stats.percentage} className="h-3" />
      </motion.div>

      {/* Recent Goals */}
      <div>
        <h2 className="font-display text-lg font-semibold mb-4">Recent Goals</h2>
        {recentGoals.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No goals yet. Create your first microgoal!</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {recentGoals.map((goal) => (
                <GoalCard key={goal.id} goal={goal} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <GoalDialog open={dialogOpen} onOpenChange={setDialogOpen} onSave={handleSave} goal={editingGoal} />
    </div>
  );
}
