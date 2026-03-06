import { useState, useCallback } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import GoalCard from "@/components/GoalCard";
import GoalDialog from "@/components/GoalDialog";
import { getGoals, addGoal, updateGoal, deleteGoal, toggleGoalStatus } from "@/lib/goals-store";
import { Goal, DEFAULT_CATEGORIES, CATEGORY_ICONS } from "@/lib/types";
import { AnimatePresence } from "framer-motion";

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>(getGoals);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const refresh = useCallback(() => setGoals(getGoals()), []);

  const handleSave = (data: { title: string; description: string; category: string; deadline: string }) => {
    if (editingGoal) updateGoal(editingGoal.id, data);
    else addGoal(data);
    setEditingGoal(null);
    refresh();
  };

  const handleToggle = (id: string) => { toggleGoalStatus(id); refresh(); };
  const handleDelete = (id: string) => { deleteGoal(id); refresh(); };
  const handleEdit = (goal: Goal) => { setEditingGoal(goal); setDialogOpen(true); };

  const filtered = goals.filter((g) => {
    if (search && !g.title.toLowerCase().includes(search.toLowerCase()) && !g.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCategory !== "all" && g.category !== filterCategory) return false;
    if (filterStatus !== "all" && g.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold">My Goals</h1>
        <Button onClick={() => { setEditingGoal(null); setDialogOpen(true); }} className="gradient-primary border-0">
          <Plus className="w-4 h-4 mr-2" /> New Goal
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search goals..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[150px]">
            <Filter className="w-3.5 h-3.5 mr-2" /><SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {DEFAULT_CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{CATEGORY_ICONS[c]} {c.charAt(0).toUpperCase() + c.slice(1)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Goal list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <p className="text-center py-12 text-muted-foreground">No goals found.</p>
        )}
      </div>

      <GoalDialog open={dialogOpen} onOpenChange={setDialogOpen} onSave={handleSave} goal={editingGoal} />
    </div>
  );
}
