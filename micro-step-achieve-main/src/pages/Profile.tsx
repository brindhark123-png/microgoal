import { Target, User, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Profile() {
  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      <h1 className="font-display text-2xl md:text-3xl font-bold mb-8">Profile</h1>

      <div className="bg-card rounded-xl p-6 shadow-card border border-border mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-lg">Guest User</h2>
            <p className="text-sm text-muted-foreground">guest@microgoal.app</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Full Name</label>
            <Input defaultValue="Guest User" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email</label>
            <Input defaultValue="guest@microgoal.app" type="email" />
          </div>
          <Button className="gradient-primary border-0">Save Changes</Button>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-card border border-border">
        <h3 className="font-display font-semibold mb-4">Account Info</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" /> Joined March 2026
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Target className="w-4 h-4" /> Free Plan
          </div>
        </div>
      </div>
    </div>
  );
}
