import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  variant?: "default" | "primary" | "accent";
}

export default function StatCard({ label, value, icon: Icon, variant = "default" }: StatCardProps) {
  const variants = {
    default: "bg-card shadow-card",
    primary: "gradient-primary text-primary-foreground",
    accent: "gradient-accent text-accent-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl p-5 ${variants[variant]}`}
    >
      <div className="flex items-center justify-between mb-3">
        <Icon className="w-5 h-5 opacity-70" />
      </div>
      <p className="text-3xl font-display font-bold">{value}</p>
      <p className={`text-sm mt-1 ${variant === "default" ? "text-muted-foreground" : "opacity-80"}`}>
        {label}
      </p>
    </motion.div>
  );
}
