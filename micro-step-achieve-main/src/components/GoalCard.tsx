import { Goal, CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/types";
import { Check, Trash2, Edit2, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { format, isPast } from "date-fns";

interface GoalCardProps {
  goal: Goal;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (goal: Goal) => void;
}

export default function GoalCard({ goal, onToggle, onDelete, onEdit }: GoalCardProps) {
  const catColors = CATEGORY_COLORS[goal.category] || { bg: "bg-muted", text: "text-muted-foreground" };
  const catIcon = CATEGORY_ICONS[goal.category] || "📌";
  const isOverdue = goal.status === "pending" && isPast(new Date(goal.deadline));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`bg-card rounded-xl p-4 shadow-card border border-border transition-all hover:shadow-elevated group ${
        goal.status === "completed" ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(goal.id)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
            goal.status === "completed"
              ? "bg-success border-success"
              : "border-muted-foreground/30 hover:border-primary"
          }`}
        >
          {goal.status === "completed" && <Check className="w-3 h-3 text-success-foreground" />}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-sm ${
              goal.status === "completed" ? "line-through text-muted-foreground" : "text-card-foreground"
            }`}
          >
            {goal.title}
          </h3>
          {goal.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{goal.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${catColors.bg} ${catColors.text}`}>
              {catIcon} {goal.category}
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
              <Clock className="w-3 h-3" />
              {format(new Date(goal.deadline), "MMM d")}
            </span>
          </div>
        </div>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(goal)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground">
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onDelete(goal.id)} className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
