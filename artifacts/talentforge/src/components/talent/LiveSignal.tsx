import { cn } from "@/lib/utils";
import { Eye, Zap, Flame, Search } from "lucide-react";

export type LiveSignalType = "searching" | "viewed" | "simulation" | "hot";

const SIGNAL_STYLE: Record<LiveSignalType, { dot: string; text: string; icon: any; pulse: boolean }> = {
  searching: { dot: "bg-green-500", text: "text-green-700 dark:text-green-400", icon: Search, pulse: true },
  viewed: { dot: "bg-blue-500", text: "text-blue-700 dark:text-blue-400", icon: Eye, pulse: false },
  simulation: { dot: "bg-purple-500", text: "text-purple-700 dark:text-purple-400", icon: Zap, pulse: true },
  hot: { dot: "bg-orange-500", text: "text-orange-700 dark:text-orange-400", icon: Flame, pulse: true },
};

export function LiveSignalDot({ type, label, className }: { type: LiveSignalType; label: string; className?: string }) {
  const style = SIGNAL_STYLE[type];
  return (
    <div className={cn("flex items-center gap-1.5", className)} data-testid={`live-signal-${type}`}>
      <span className="relative flex h-2 w-2 shrink-0">
        {style.pulse && (
          <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-60", style.dot)} />
        )}
        <span className={cn("relative inline-flex rounded-full h-2 w-2", style.dot)} />
      </span>
      <span className={cn("text-[11px] font-semibold leading-none", style.text)}>{label}</span>
    </div>
  );
}

export { SIGNAL_STYLE };
