import { Link } from "react-router-dom";
import { Target, ArrowRight, CheckCircle2, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const features = [
  { icon: CheckCircle2, title: "Track Microgoals", desc: "Break big dreams into small, achievable daily goals." },
  { icon: TrendingUp, title: "See Progress", desc: "Visual progress bars and streaks keep you motivated." },
  { icon: Calendar, title: "Stay On Schedule", desc: "Set deadlines, get reminders, never miss a beat." },
];

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="gradient-hero text-primary-foreground px-6 py-20 md:py-32 flex-shrink-0">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 rounded-full px-4 py-1.5 text-sm mb-6">
              <Target className="w-4 h-4" />
              Daily Goal Tracker
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Small goals.<br />
              <span className="text-accent">Big results.</span>
            </h1>
            <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-8">
              MicroGoal helps you break down your ambitions into daily, achievable microgoals. Track progress, build streaks, and watch yourself grow.
            </p>
            <div className="flex gap-3 justify-center">
              <Button asChild size="lg" className="gradient-accent border-0 text-accent-foreground font-semibold px-8">
                <Link to="/dashboard">
                  Get Started <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            Everything you need to <span className="text-primary">stay on track</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card border border-border text-center"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto px-6 py-8 border-t border-border text-center text-sm text-muted-foreground">
        © 2026 MicroGoal. Built to help you grow, one goal at a time.
      </footer>
    </div>
  );
}
