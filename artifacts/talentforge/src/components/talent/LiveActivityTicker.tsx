import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Zap, Flame, Search, Radio } from "lucide-react";
import { mockCandidates } from "@/data/mockData";
import { cn } from "@/lib/utils";
import type { LiveSignalType } from "./LiveSignal";

const ICONS: Record<LiveSignalType, any> = {
  searching: Search,
  viewed: Eye,
  simulation: Zap,
  hot: Flame,
};

const COLORS: Record<LiveSignalType, string> = {
  searching: "text-green-600 dark:text-green-400",
  viewed: "text-blue-600 dark:text-blue-400",
  simulation: "text-purple-600 dark:text-purple-400",
  hot: "text-orange-600 dark:text-orange-400",
};

const events = mockCandidates
  .filter(c => !!(c as any).liveSignal)
  .map(c => ({
    id: c.id,
    name: c.name.split(" ")[0] + " " + c.name.split(" ")[1]?.[0] + ".",
    domain: c.domain,
    ...(c as any).liveSignal as { type: LiveSignalType; label: string },
  }));

export function LiveActivityTicker() {
  const [index, setIndex] = useState(0);
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    const rotate = setInterval(() => {
      setIndex(i => (i + 1) % events.length);
      setSecondsAgo(0);
    }, 4000);
    return () => clearInterval(rotate);
  }, []);

  useEffect(() => {
    const tick = setInterval(() => setSecondsAgo(s => s + 1), 1000);
    return () => clearInterval(tick);
  }, [index]);

  if (events.length === 0) return null;
  const event = events[index];
  const Icon = ICONS[event.type];

  return (
    <div
      className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-2.5 shadow-sm overflow-hidden"
      data-testid="live-activity-ticker"
    >
      <div className="flex items-center gap-1.5 shrink-0 pr-3 border-r border-border">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Live</span>
      </div>

      <div className="flex-1 min-w-0 h-5 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={event.id + event.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex items-center gap-2 text-sm"
          >
            <Icon className={cn("w-4 h-4 shrink-0", COLORS[event.type])} />
            <span className="font-semibold text-foreground truncate">{event.name}</span>
            <span className="text-muted-foreground truncate">
              {event.type === "searching" ? "is" : ""} {event.label.charAt(0).toLowerCase() + event.label.slice(1)}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <span className="text-[11px] text-muted-foreground shrink-0 font-mono tabular-nums">
        {secondsAgo === 0 ? "now" : `${secondsAgo}s ago`}
      </span>
    </div>
  );
}
