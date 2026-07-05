import { Link } from "wouter";
import { Search, Bell, Plus, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";
import { StreakBadge } from "@/components/talent/StreakBadge";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 right-0 left-0 md:left-[240px] h-16 bg-card border-b border-border shadow-sm z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1 md:hidden">
        <span className="font-bold text-lg text-primary">TalentForge</span>
      </div>

      <div className="hidden md:flex flex-1 items-center max-w-xl relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search candidates by skill, domain, TFES score..."
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <StreakBadge />

        <Link href="/project/new">
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-sm font-medium h-9 px-4 gap-2">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Post Project</span>
          </Button>
        </Link>

        {/* Dark / Light toggle */}
        <button
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="relative p-2 text-muted-foreground hover:bg-accent hover:text-foreground rounded-full transition-colors"
          data-testid="theme-toggle"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <button className="relative p-2 text-muted-foreground hover:bg-accent hover:text-foreground rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-card"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold text-foreground">Rahul S.</span>
            <span className="text-xs text-muted-foreground">AutoSense Labs</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-primary flex items-center justify-center font-bold text-sm">
            RS
          </div>
        </div>
      </div>
    </header>
  );
}
